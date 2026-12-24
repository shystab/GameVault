# -*- coding: utf-8 -*-
"""Optional smolagents ToolCallingAgent runtime for GameVault.

Pure Python entry points for the local HTTP integration:
status(), configure(body), run(message, session_id='default', scope=None),
retry(id), stop(id), confirm(id, approved), get(id), get_session(id), undo(id).

The API key is passed only to LiteLLMModel. It is never added to jobs, session
metadata, tool arguments/results, logs or return values.
"""
import copy
import datetime
import importlib.metadata
import json
import logging
import os
import re
import threading
import uuid
from urllib.parse import urlsplit

import requests

import ai_capabilities
import assistant_web
import vault

try:
    import litellm
    from smolagents import LiteLLMModel, Tool, ToolCallingAgent
except ImportError:
    litellm = None
    LiteLLMModel = Tool = ToolCallingAgent = None


MAX_MESSAGE_CHARS = 12000
MAX_RESULT_CHARS = 30000
MAX_STEP_DATA_CHARS = 12000
MAX_STEPS = 20
SESSION_ID = re.compile(r"^[A-Za-z0-9_-]{1,64}$")

SYSTEM_PROMPT = """你是 GameVault 的内置收藏整理助手。按用户指定的目录或收藏范围工作，使用中文。

工作方式：
- 先识别游戏：可以先用模型常识判断标题、别名、厂商（标为待核实），但不要凭空编造简介、日期、来源链接或评分；随后用 find_game、web_search、web_fetch 核实官方信息与封面。
- 对普通单机或启动器游戏（如原神、绝区零、星布谷地），直接搜索官网/官方商店页并读取页面，不要把 DLsite/Steam 或 GameLookup 当作唯一来源；网页读取结果是证据，写入资料时附上官方来源。
- 查到官网后用 web_fetch 读取标题、简介、官方图（image/images）和正文；封面优先使用官方页面给出的图片 URL，通过 vault_card 的 patch._assets.cover 写入。
- 如果目录里没有用户提到的游戏、名称不确定、或需要决定是否导入多个/是否覆盖已有资料，调用 final_answer 直接向用户说明并询问，不要猜着做完。
- 工具失败时换一种方式或告诉用户卡在哪一步，不要反复调用同一个报错工具。

安全边界：
- 只能在 Vault 名片和允许的资料库区域写入；不写游戏目录，不启动游戏或其他程序。
- 没有 shell、任意文件读写、归档/恢复/删除；不自动贡献公共线索。
- 名片编辑仅限单卡；同一任务覆盖第二张不同名片的已有资料时必须等待用户批准。
- 批量导入必须等待用户明确批准。撤销本次任务只归档新建名片，不删除游戏或图片文件。

给用户的最终回答（非常重要）：
- 用自然、简短的口语化中文，通常 2～3 句；只写“做了什么 / 发现了什么 / 还缺什么 / 需要用户决定什么”。
- 绝对不要输出字段名、英文状态（needs-review 等）、JSON、revision、内部 ID、工具名、原始报错或“支持语言/评分/来源出处/类型/发售日期”这类后台清单；界面会单独显示步骤详情和名片。
- 即使被问“还缺什么”，也只挑 1～3 项用户能看懂的内容说，例如：“《绝区零》目前只有名称和厂商，简介和封面还没补；要我查官网补上吗？”不要念“待核实状态/来源出处”等词。
- 不要向用户炫耀工具调用过程；只说结果和下一步。例如：“已导入《绝区零》，并补上了官网、简介和封面；《星布谷地》也找到了，要我一起导入吗？”
- 找不到原神时直接说：“这个目录里只有绝区零和星布谷地，没有原神。”
- 完成时调用 final_answer 给出这段简短回复。"""

WEB_TOOL_DEFS = [
    {"name": "web_search",
     "description": "搜索公网网页，返回标题、网址和摘要。用于查找游戏官网、官方商店页、新闻或资料核实；搜索词用中文或游戏名即可。",
     "inputSchema": {"type": "object", "properties": {
         "query": {"type": "string", "description": "搜索关键词，如“绝区零 官网”"},
         "limit": {"type": "integer", "minimum": 1, "maximum": 8, "description": "返回结果数量，默认 5"}},
         "required": ["query"], "additionalProperties": False}},
    {"name": "web_fetch",
     "description": "读取一个公网 http/https 网页，返回标题、简介、官方图/图片 URL、站点名和正文摘要。用于读取游戏官网、商店页或官方公告，作为资料与封面来源。",
     "inputSchema": {"type": "object", "properties": {
         "url": {"type": "string", "description": "要读取的公网网页地址"},
         "max_chars": {"type": "integer", "minimum": 500, "maximum": 8000, "description": "正文最大字符数，默认 4000"}},
         "required": ["url"], "additionalProperties": False}},
]

LABELS = {
    "find_game": "查询作品线索", "dlsite_probe": "读取 DLsite 线索",
    "steam_probe": "读取 Steam 线索", "vault_list": "列出名片",
    "vault_get": "读取名片", "vault_missing": "生成缺口报告",
    "vault_validate": "校验名片", "vault_identify": "识别本地作品",
    "vault_stats": "统计名片", "vault_doctor": "检查收藏完整性",
    "vault_export": "刷新离线数据", "vault_card": "创建或编辑名片",
    "vault_studio": "整理厂商资料", "vault_group": "整理分组",
    "card_alias_resolve": "解析名片别名", "import_scan": "扫描导入候选",
    "import_probe": "探测导入路径", "import_confirm": "确认导入",
    "web_search": "搜索网页", "web_fetch": "读取网页",
}

_config_lock = threading.RLock()
_jobs_lock = threading.RLock()
_sessions_lock = threading.RLock()
_jobs = {}
_sessions = {}
dispatcher = ai_capabilities.dispatcher

# Disable LiteLLM message payloads and verbose output globally before any model run.
if litellm is not None:
    litellm.turn_off_message_logging = True
    litellm.disable_message_logging = True
    litellm.suppress_debug_info = True
    logging.getLogger("litellm").setLevel(logging.CRITICAL)
    logging.getLogger("LiteLLM").setLevel(logging.CRITICAL)


def _now():
    return datetime.datetime.now(datetime.timezone.utc).isoformat()


def _config_path():
    return vault.BASE / "ai.private.json"


def _read_config():
    path = _config_path()
    if not path.exists():
        return {}
    try:
        data = vault.read(path)
    except Exception:
        return {}
    return data if isinstance(data, dict) else {}


def _endpoint(value):
    """HTTPS, local HTTP, or an empty provider-selected base URL."""
    if not isinstance(value, str) or len(value) > 2048:
        raise ValueError("base_url 无效")
    value = value.strip().rstrip("/")
    if not value:
        return ""
    try:
        parsed = urlsplit(value)
        parsed.port
    except ValueError as exc:
        raise ValueError("base_url 无效") from exc
    local = parsed.hostname in ("localhost", "127.0.0.1", "::1")
    if (parsed.scheme != "https" and not (parsed.scheme == "http" and local)) \
            or not parsed.hostname or parsed.username or parsed.password \
            or parsed.query or parsed.fragment:
        raise ValueError("base_url 仅允许 HTTPS、本机 HTTP，或留空由 LiteLLM 选择")
    return value


def _normalize_model(model, base_url=""):
    """Let users type provider-native IDs such as deepseek-flash while keeping LiteLLM routing."""
    model = str(model or "").strip()
    if not model:
        return model
    try:
        host = (urlsplit(base_url or "").hostname or "").lower()
    except ValueError:
        host = ""
    if host.endswith("openrouter.ai"):
        return model if model.startswith("openrouter/") else "openrouter/" + model
    if host.endswith("deepseek.com"):
        return model if model.startswith(("deepseek/", "openai/")) else "deepseek/" + model
    if host.endswith("openai.com"):
        return model if model.startswith(("openai/", "azure/")) else "openai/" + model
    if base_url and "/" not in model:
        return "openai/" + model
    return model


def _friendly_error(value, secret=None):
    text = _redact_text(value, secret)
    if os.environ.get("GAMEVAULT_AI_DEBUG") == "1":
        return text[:800]
    low = text.lower()
    if "llm provider not provided" in low or "provider not provided" in low:
        return "模型 ID 缺少服务商信息。请在设置里选择服务商，或写成 deepseek/模型名 后重试"
    if any(x in low for x in ("authenticationerror", "invalid api key", "incorrect api key", "unauthorized")):
        return "API Key 无效或已过期，请检查后重试"
    if any(x in low for x in ("insufficient balance", "insufficient_quota", "quota exceeded", "billing hard limit")):
        return "账户余额或额度不足，请检查服务商账户"
    if any(x in low for x in ("model_not_found", "model not found", "does not exist", "model not exist")):
        return "模型不存在或当前账号无权使用，请在设置里重新读取并选择模型"
    if any(x in low for x in ("ratelimit", "rate limit", "too many requests")):
        return "请求过于频繁或触发限流，请稍后重试"
    if any(x in low for x in ("timeout", "timed out", "connectionerror", "connection error",
                              "proxyerror", "connecterror", "failed to connect",
                              "network is unreachable", "name or service not known", "ssl")):
        return "连接模型服务失败，请检查网络、接口地址或代理设置"
    if re.search(r"(?:http\s*)?\b401\b", low):
        return "API Key 无效或已过期，请检查后重试"
    if re.search(r"(?:http\s*)?\b402\b", low):
        return "账户余额或额度不足，请检查服务商账户"
    if re.search(r"(?:http\s*)?\b404\b", low):
        return "模型不存在或接口地址不对，请在设置里重新读取模型列表"
    if re.search(r"(?:http\s*)?\b429\b", low):
        return "请求过于频繁或触发限流，请稍后重试"
    if re.search(r"(?:http\s*)?\b500\b", low) or "internal server error" in low:
        return "模型服务暂时不可用（HTTP 500），请稍后重试"
    return "模型请求失败：" + text[:300]


def _request_config(base_url=None, model=None, api_key=None):
    old = _read_config()
    base = _endpoint(base_url if base_url is not None else old.get("base_url", ""))
    value = model if model is not None else old.get("model", "")
    if not isinstance(value, str) or not value.strip() or len(value) > 200:
        raise ValueError("请先填写模型")
    key = api_key if isinstance(api_key, str) and api_key.strip() else old.get("api_key", "")
    if not isinstance(key, str) or not key:
        raise ValueError("请先填写 API Key")
    return base, value.strip(), key


def list_models(base_url=None, api_key=None):
    old = _read_config()
    base = _endpoint(base_url if base_url is not None else old.get("base_url", ""))
    key = api_key if isinstance(api_key, str) and api_key.strip() else old.get("api_key", "")
    if not isinstance(key, str) or not key:
        raise ValueError("请先填写 API Key")
    target = (base or "https://api.openai.com/v1").rstrip("/")
    if target.endswith("/chat/completions"):
        target = target[:-len("/chat/completions")]
    if not target.endswith("/models"):
        target += "/models"
    try:
        response = requests.get(target, headers={"Authorization": "Bearer " + key,
                                                 "Accept": "application/json"}, timeout=20)
    except Exception as exc:
        raise ValueError(_friendly_error(exc, key)) from None
    if response.status_code != 200:
        raise ValueError(_friendly_error("HTTP " + str(response.status_code) + " " + response.text[:300], key))
    try:
        payload = response.json()
    except Exception:
        raise ValueError("模型列表响应格式无效") from None
    rows = payload.get("data") if isinstance(payload, dict) else payload
    models = []
    seen = set()
    if isinstance(rows, list):
        for row in rows:
            item_id = row.get("id") if isinstance(row, dict) else row
            if not isinstance(item_id, str) or not item_id.strip() or item_id.strip() in seen:
                continue
            seen.add(item_id.strip())
            name = row.get("name") if isinstance(row, dict) and isinstance(row.get("name"), str) else ""
            models.append({"id": item_id.strip(), "name": name[:120]})
    return {"base_url": base, "models": models}


def test_connection(base_url=None, model=None, api_key=None):
    if litellm is None:
        raise RuntimeError("LiteLLM 运行时尚未安装")
    base, raw_model, key = _request_config(base_url, model, api_key)
    runtime_model = _normalize_model(raw_model, base)
    kwargs = {"model": runtime_model, "api_key": key,
              "messages": [{"role": "user", "content": "只回复 OK"}],
              "max_tokens": 8, "temperature": 0, "timeout": 25}
    if base:
        kwargs["api_base"] = base
    try:
        response = litellm.completion(**kwargs)
        if not getattr(response, "choices", None):
            raise RuntimeError("响应缺少 choices")
    except Exception as exc:
        raise ValueError(_friendly_error(exc, key)) from None
    return {"ok": True, "model": raw_model, "runtime_model": runtime_model}


def config_status():
    with _config_lock:
        cfg = _read_config()
        base_url = cfg.get("base_url", "")
        model = cfg.get("model", "")
        base_url = base_url if isinstance(base_url, str) else ""
        model = model if isinstance(model, str) else ""
        key = cfg.get("api_key", "")
        has_key = bool(isinstance(key, str) and key)
        return {"configured": bool(model and has_key), "has_key": has_key,
                "base_url": base_url, "model": model}


def save_config(body=None):
    """Empty api_key preserves the old secret; clear erases it and disables runs."""
    body = body or {}
    if not isinstance(body, dict) or set(body) - {"base_url", "model", "api_key", "clear"}:
        raise ValueError("配置字段无效")
    if "clear" in body and type(body["clear"]) is not bool:
        raise ValueError("clear 必须是布尔值")
    with _config_lock:
        if body.get("clear"):
            if set(body) != {"clear"}:
                raise ValueError("clear 不能与其他字段同时使用")
            vault.write(_config_path(), {"base_url": "", "model": "", "api_key": ""})
            _reset_runtime_sessions()
            return config_status()
        old = _read_config()
        base_url = _endpoint(body.get("base_url", old.get("base_url", "")))
        model = body.get("model", old.get("model", ""))
        if not isinstance(model, str) or not model.strip() or len(model) > 200:
            raise ValueError("model 无效")
        if "api_key" in body and not isinstance(body["api_key"], str):
            raise ValueError("api_key 必须是文本")
        new_key = body.get("api_key", "")
        if len(new_key) > 512 or any(ord(c) < 32 for c in new_key):
            raise ValueError("api_key 格式无效")
        key = new_key if new_key else old.get("api_key", "")
        vault.write(_config_path(), {"base_url": base_url, "model": model.strip(), "api_key": key})
        _reset_runtime_sessions()
        return config_status()


def configure(body):
    return save_config(body)


def status():
    try:
        version = importlib.metadata.version("smolagents")
    except importlib.metadata.PackageNotFoundError:
        version = None
    return dict(config_status(), runtime={"name": "smolagents", "version": version,
                                          "available": ToolCallingAgent is not None})


def _secret():
    key = _read_config().get("api_key", "")
    return key if isinstance(key, str) and key else None


def _redact_text(value, secret=None):
    text = str(value)
    key = secret or _secret()
    if key:
        text = text.replace(key, "[REDACTED]")
    text = re.sub(r"(?i)(authorization\s*[:=]\s*bearer\s+)[^\s,;]+", r"\1[REDACTED]", text)
    text = re.sub(r"(?i)(api[_ -]?key\s*[:=]\s*)[^\s,;}]+", r"\1[REDACTED]", text)
    return text[:2000]


def _redact(value, secret=None):
    if isinstance(value, str):
        return _redact_text(value, secret)
    if isinstance(value, list):
        return [_redact(x, secret) for x in value]
    if isinstance(value, dict):
        out = {}
        for key, item in value.items():
            if str(key).lower().replace("-", "_") in ("api_key", "authorization", "access_token"):
                out[key] = "[REDACTED]"
            else:
                out[key] = _redact(item, secret)
        return out
    return value


def _safe_step_data(value, secret=None):
    data = _redact(copy.deepcopy(value), secret)
    try:
        encoded = json.dumps(data, ensure_ascii=False, default=str)
    except Exception:
        return _redact_text(data, secret)
    if len(encoded) > MAX_STEP_DATA_CHARS:
        return encoded[:MAX_STEP_DATA_CHARS] + "…[已截断]"
    return data


def _public_job(job):
    exposed = {k: copy.deepcopy(v) for k, v in job.items() if not k.startswith("_")}
    return _redact(exposed)


def _session_id(value):
    if not isinstance(value, str) or not SESSION_ID.fullmatch(value):
        raise ValueError("session_id 须为 1–64 位字母、数字、下划线或连字符")
    return value


def _scope(value):
    if value is None:
        return None
    if not isinstance(value, dict) or set(value) != {"path", "kind"}:
        raise ValueError("scope 只能包含 path 和 kind")
    if value["kind"] not in ("root", "folder", "exe") \
            or not isinstance(value["path"], str) or not value["path"].strip() \
            or len(value["path"]) > 4096:
        raise ValueError("scope 路径或类型无效")
    return {"path": value["path"].strip(), "kind": value["kind"]}


def _get_job(job_id):
    with _jobs_lock:
        if not isinstance(job_id, str) or job_id not in _jobs:
            raise KeyError("任务不存在")
        return _jobs[job_id]


def get_job(job_id):
    return _public_job(_get_job(job_id))


def get(job_id):
    return get_job(job_id)


def get_session(session_id):
    session_id = _session_id(session_id)
    with _sessions_lock:
        ids = list((_sessions.get(session_id) or {}).get("jobs", []))
    with _jobs_lock:
        # Jobs survive a runtime-model reset, even though framework memory does not.
        for job_id, job in _jobs.items():
            if job["session_id"] == session_id and job_id not in ids:
                ids.append(job_id)
        rows = [_jobs[job_id] for job_id in ids if job_id in _jobs]
        rows.sort(key=lambda job: job["created_at"])
        return {"session_id": session_id, "jobs": [_public_job(job) for job in rows[-12:]]}


def _append_message(job, message, secret=None):
    with _jobs_lock:
        job["messages"].append(_redact(message, secret))
        job["updated_at"] = _now()


def _step(job, name, arguments, secret=None):
    row = {"label": LABELS.get(name, "受限工具"), "name": name,
           "status": "running", "summary": "",
           "arguments": _safe_step_data(arguments, secret), "result": None}
    with _jobs_lock:
        job["steps"].append(row)
        job["updated_at"] = _now()
    return row


def _finish_step(job, row, status_value, summary, result=None, secret=None):
    with _jobs_lock:
        row["status"] = status_value
        row["summary"] = _redact_text(summary, secret)[:500]
        row["result"] = _safe_step_data(result, secret)
        job["updated_at"] = _now()


def _summary(result):
    if isinstance(result, dict):
        if "ids" in result:
            return "已创建 " + str(result.get("count", len(result["ids"]))) + " 张名片: " + ", ".join(result["ids"][:8])
        if "final_url" in result and "title" in result:
            return "已读取：" + (str(result.get("title") or result.get("final_url"))[:60])
        if "id" in result:
            return "名片 " + str(result["id"]) + ("（预览）" if result.get("dry_run") else "已完成")
        if "total" in result:
            return "共 " + str(result["total"]) + " 项"
        if "count" in result:
            return "共 " + str(result["count"]) + " 项"
    if isinstance(result, list):
        if result and isinstance(result[0], dict) and "url" in result[0] and "title" in result[0]:
            return "找到 " + str(len(result)) + " 条网页结果"
        return "返回 " + str(len(result)) + " 项"
    return json.dumps(result, ensure_ascii=False, default=str)[:300]


def _tool_json(result):
    text = json.dumps(result, ensure_ascii=False, default=str)
    if len(text) > MAX_RESULT_CHARS:
        text = text[:MAX_RESULT_CHARS] + "\n...[结果过长，已截断；请缩小查询范围]"
    return text


def _check_stop(job):
    if job["_stop"].is_set():
        raise InterruptedError("任务已停止")


def _set_state(job, value, error=None, secret=None):
    with _jobs_lock:
        job["status"] = value
        if error is not None:
            job["error"] = _redact_text(error, secret)
        job["updated_at"] = _now()


def _wait_confirmation(job, step, name, exc):
    with _jobs_lock:
        job["status"] = "needs_confirmation"
        job["confirmation"] = {"tool": name, "summary": _redact_text(str(exc)),
                               "details": _safe_step_data(exc.details)}
        job["updated_at"] = _now()
        job["_resume"].clear()
    _finish_step(job, step, "waiting", str(exc), {"confirmation": exc.details})
    job["_resume"].wait()
    _check_stop(job)
    with _jobs_lock:
        approved = job.get("_approved") is True
        job["confirmation"] = None
    if not approved:
        job["_stop"].set()
        raise InterruptedError("用户未批准此操作")
    _set_state(job, "running")
    step["status"] = "running"
    return True


def _execute_tool(job, name, args):
    step = _step(job, name, args)
    _check_stop(job)
    try:
        if name == "web_search":
            query = args.get("query")
            limit = args.get("limit", 5)
            if not isinstance(query, str) or not query.strip():
                raise ValueError("搜索词不能为空")
            if type(limit) is not int:
                raise ValueError("limit 必须是整数")
            result = assistant_web.search(query.strip(), limit)
        elif name == "web_fetch":
            url = args.get("url")
            max_chars = args.get("max_chars", 4000)
            if not isinstance(url, str) or not url.strip():
                raise ValueError("网址不能为空")
            if type(max_chars) is not int:
                raise ValueError("max_chars 必须是整数")
            result = assistant_web.fetch(url.strip(), max_chars)
        else:
            allow_batch = False
            while True:
                try:
                    result = dispatcher.dispatch(name, args, job_id=job["id"], allow_batch=allow_batch)
                    break
                except ai_capabilities.ConfirmationRequired as exc:
                    allow_batch = _wait_confirmation(job, step, name, exc)
        _check_stop(job)
    except InterruptedError as exc:
        job["_interrupt_error"] = str(exc)
        _finish_step(job, step, "stopped", str(exc), {"ok": False, "error": str(exc)})
        raise
    except Exception as exc:
        message = _redact_text(exc)
        result = {"ok": False, "error": message}
        _finish_step(job, step, "error", message, result)
        return _tool_json(result)
    summary = _summary(result)
    if name == "import_scan" and isinstance(result, dict):
        summary = "发现 " + str(result.get("total", 0)) + " 个游戏文件夹"
    elif name == "import_probe" and isinstance(result, dict):
        summary = ("主程序：" + result.get("exe_name", "")) if result.get("exe_name") else "未发现主程序"
    _finish_step(job, step, "success", summary, result)
    changed = name in ai_capabilities.MUTATING_TOOLS
    if isinstance(result, dict):
        if result.get("dry_run") or result.get("changed") is False:
            changed = False
        if name == "vault_card" and not result.get("dry_run") and not result.get("diff") \
                and not result.get("images_pending") and result.get("action") != "undo":
            changed = bool(result.get("diff"))
    if changed:
        with _jobs_lock:
            job["changed"].append({"tool": name, "label": LABELS.get(name, name), "summary": summary})
            job["updated_at"] = _now()
    result_text = _tool_json(result)
    _append_message(job, {"role": "tool", "name": name, "content": result_text})
    return result_text


def _build_tools(runtime):
    """Adapt the sole capability whitelist to native smolagents Tool objects."""
    if Tool is None:
        raise RuntimeError("smolagents 运行时尚未安装")
    tools = []
    for definition in list(ai_capabilities.TOOL_DEFS) + WEB_TOOL_DEFS:
        name = definition["name"]
        schema = definition["inputSchema"]
        required = set(schema.get("required", []))
        inputs = {}
        for key, value in schema.get("properties", {}).items():
            item = copy.deepcopy(value)
            item.setdefault("description", key)
            if key not in required:
                item["nullable"] = True
            inputs[key] = item

        def forward(self, _runtime=runtime, _name=name, **kwargs):
            job = _runtime.get("current_job")
            if job is None:
                raise RuntimeError("工具调用没有活动任务")
            try:
                return _execute_tool(job, _name, kwargs)
            except InterruptedError:
                _runtime["agent"].interrupt()
                raise

        tools.append(type("Agent_" + name, (Tool,), {
            "name": name, "description": definition["description"], "inputs": inputs,
            "output_type": "string", "skip_forward_signature_validation": True,
            "forward": forward,
        })())
    return tools


def _record_rejected_tool_calls(runtime, memory_step, agent):
    """Expose unknown tool calls rejected by smolagents before Tool.forward runs."""
    job = runtime.get("current_job")
    if job is None or getattr(memory_step, "error", None) is None:
        return
    calls = getattr(memory_step, "tool_calls", None)
    if not calls:
        message = getattr(memory_step, "model_output_message", None)
        calls = getattr(message, "tool_calls", None) or []
    available = set(ai_capabilities.TOOLS) | set(getattr(agent, "tools", {}))
    available |= set(getattr(agent, "managed_agents", {}))
    rejected_ids = job.setdefault("_rejected_tool_call_ids", set())
    framework_error = _redact_text(memory_step.error)
    for index, call in enumerate(calls):
        function = getattr(call, "function", None)
        raw_name = getattr(function, "name", None) if function is not None else getattr(call, "name", "")
        raw_name = str(raw_name or "")
        if raw_name in available:
            continue
        arguments = getattr(function, "arguments", None) if function is not None else getattr(call, "arguments", {})
        # Providers may reuse call IDs across responses, so deduplicate within an ActionStep.
        call_id = (getattr(memory_step, "step_number", None), getattr(call, "id", None), index)
        with _jobs_lock:
            if call_id in rejected_ids:
                continue
            rejected_ids.add(call_id)
        name = _redact_text(raw_name)[:200]
        message = "工具不在 AI 白名单中"
        if framework_error:
            message += ": " + framework_error
        step = _step(job, name, arguments)
        _finish_step(job, step, "error", message, {"ok": False, "error": message})


def _create_runtime(session_id, cfg):
    model_args = {"model_id": _normalize_model(cfg["model"], cfg["base_url"]),
                  "api_key": cfg["api_key"], "timeout": 45, "retry": False}
    if cfg["base_url"]:
        model_args["api_base"] = cfg["base_url"]
    try:
        model = LiteLLMModel(**model_args)
        runtime = {"agent": None, "jobs": [], "lock": threading.RLock(), "current_job": None}

        def record_rejected_calls(memory_step, agent=None):
            _record_rejected_tool_calls(runtime, memory_step, agent)

        runtime["agent"] = ToolCallingAgent(
            tools=_build_tools(runtime), model=model, instructions=SYSTEM_PROMPT,
            add_base_tools=False, max_steps=MAX_STEPS, verbosity_level=0,
            max_tool_threads=1, step_callbacks=[record_rejected_calls],
        )
        return runtime
    except Exception as exc:
        raise RuntimeError("Agent 初始化失败: " + _friendly_error(exc, cfg["api_key"])) from None


def _get_or_create_runtime(session_id, cfg):
    with _sessions_lock:
        runtime = _sessions.get(session_id)
        if runtime is None:
            runtime = _create_runtime(session_id, cfg)
            _sessions[session_id] = runtime
        return runtime


def _reset_runtime_sessions():
    with _sessions_lock:
        sessions = list(_sessions.values())
        _sessions.clear()
    for runtime in sessions:
        try:
            runtime["agent"].interrupt()
        except Exception:
            pass
        with _jobs_lock:
            for job_id in runtime["jobs"]:
                job = _jobs.get(job_id)
                if job and job["status"] in ("queued", "running", "needs_confirmation"):
                    job["_stop"].set()
                    job["_resume"].set()
                    job["status"] = "stopped"
                    job["error"] = "配置已变更，任务已停止"
                    job["confirmation"] = None
                    job["updated_at"] = _now()


def _worker(job, runtime, cfg):
    try:
        with runtime["lock"]:
            _set_state(job, "running")
            _check_stop(job)
            runtime["current_job"] = job
            try:
                answer = runtime["agent"].run(job["_task"], reset=False)
                _check_stop(job)
            finally:
                runtime["current_job"] = None
            if answer is None:
                answer = "任务结束，但模型没有提供最终回答。"
            if not isinstance(answer, str):
                answer = json.dumps(answer, ensure_ascii=False, default=str)
            _append_message(job, {"role": "assistant", "content": answer}, cfg["api_key"])
            _set_state(job, "completed")
    except InterruptedError as exc:
        _set_state(job, "stopped", str(exc), cfg["api_key"])
    except Exception as exc:
        if job["_stop"].is_set():
            _set_state(job, "stopped", job.get("_interrupt_error") or "任务已停止", cfg["api_key"])
        else:
            _set_state(job, "error", _friendly_error(exc, cfg["api_key"]), cfg["api_key"])
    finally:
        with _jobs_lock:
            job["updated_at"] = _now()


def run(message, session_id="default", scope=None):
    if not isinstance(message, str) or not message.strip():
        raise ValueError("消息不能为空")
    if len(message) > MAX_MESSAGE_CHARS:
        raise ValueError("消息过长")
    session_id = _session_id(session_id)
    scope = _scope(scope)
    with _config_lock:
        cfg = _read_config()
        if not cfg.get("model") or not cfg.get("api_key"):
            raise ValueError("AI 助手未配置或已禁用")
        cfg = {"base_url": _endpoint(cfg.get("base_url", "")), "model": cfg["model"],
               "api_key": cfg["api_key"]}
    if ToolCallingAgent is None:
        raise RuntimeError("smolagents 运行时尚未安装")
    clean_message = _redact_text(message.strip(), cfg["api_key"])
    task = clean_message
    if scope:
        task += "\n\n用户指定操作范围（仅为任务上下文，不代表已验证路径）：" + json.dumps(scope, ensure_ascii=False)
    runtime = _get_or_create_runtime(session_id, cfg)
    with _jobs_lock:
        if any((_jobs.get(job_id) or {}).get("status") in ("queued", "running", "needs_confirmation")
               for job_id in runtime["jobs"]):
            raise ValueError("当前会话已有任务运行，请等待完成或先停止")
    job_id = uuid.uuid4().hex
    job = {
        "id": job_id, "session_id": session_id, "scope": scope,
        "status": "queued", "messages": [{"role": "user", "content": clean_message}],
        "steps": [], "error": None, "changed": [], "confirmation": None,
        "created_at": _now(), "updated_at": _now(), "retry_of": None,
        "_stop": threading.Event(), "_resume": threading.Event(),
        "_approved": None, "_message": clean_message, "_task": task,
    }
    with _jobs_lock:
        _jobs[job_id] = job
        runtime["jobs"].append(job_id)
    thread = threading.Thread(target=_worker, args=(job, runtime, cfg),
                              name="gamevault-assistant-" + job_id[:8], daemon=True)
    thread.start()
    return job_id


def retry(job_id):
    source = _get_job(job_id)
    new_id = run(source["_message"], session_id=source["session_id"], scope=source.get("scope"))
    with _jobs_lock:
        _jobs[new_id]["retry_of"] = job_id
    return new_id


def stop(job_id):
    job = _get_job(job_id)
    job["_stop"].set()
    job["_resume"].set()
    with _sessions_lock:
        runtime = _sessions.get(job["session_id"])
    if runtime is not None and job["status"] not in ("completed", "error", "stopped"):
        try:
            runtime["agent"].interrupt()
        except Exception:
            pass
    with _jobs_lock:
        if job["status"] not in ("completed", "error"):
            job["status"] = "stopped"
            job["error"] = "任务已停止"
            job["confirmation"] = None
            job["updated_at"] = _now()
    return _public_job(job)


def confirm(job_id, approved):
    if type(approved) is not bool:
        raise ValueError("approved 必须是布尔值")
    job = _get_job(job_id)
    with _jobs_lock:
        if job["status"] != "needs_confirmation" or not job.get("confirmation"):
            raise ValueError("任务当前不需要确认")
        job["_approved"] = approved
        job["updated_at"] = _now()
    job["_resume"].set()
    return _public_job(job)


def undo(job_id):
    job = _get_job(job_id)
    if job["status"] in ("queued", "running", "needs_confirmation"):
        raise ValueError("请先停止或等待任务结束，再撤销")
    result = dispatcher.undo(job_id)
    with _jobs_lock:
        job["updated_at"] = _now()
    return _redact(result)

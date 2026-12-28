# -*- coding: utf-8 -*-
"""Assistant tests use only disposable fictional data and a local mock LLM."""
import base64
import contextlib
import io
import json
import os
import tempfile
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from unittest.mock import patch

from PIL import Image

# Redirect before importing Vault: its normal initialization resolves CONFIG/GAL.
_BOOTSTRAP = tempfile.TemporaryDirectory(prefix=".assistant-bootstrap-",
                                        dir=str(Path(__file__).resolve().parent))
os.environ["GAMEVAULT_VAULT_BASE"] = _BOOTSTRAP.name

import ai_capabilities
import assistant
import assistant_bridge
import vault


SECRET = "gv-test-secret-DO-NOT-LEAK"


def content(text):
    # ToolCallingAgent finishes through its built-in final_answer tool.
    return {"choices": [{"message": {"role": "assistant", "content": "", "tool_calls": [{
        "id": "final-1", "type": "function",
        "function": {"name": "final_answer", "arguments": json.dumps({"answer": text}, ensure_ascii=False)},
    }]}}]}


def message_text(message):
    content = message.get("content", "")
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        return "\n".join(str(part.get("text", part)) if isinstance(part, dict) else str(part)
                         for part in content)
    return str(content)


def request_text(payload):
    return "\n".join(message_text(message) for message in payload.get("messages", []))


def current_task_text(payload):
    # LiteLLM may serialize tool responses as user messages; use the last task marker instead.
    return request_text(payload).rsplit("New task:\n", 1)[-1]


def latest_tool_result(payload):
    # smolagents/LiteLLM may serialize tool responses as role=tool or role=user.
    for message in reversed(payload.get("messages", [])):
        text = message_text(message)
        try:
            return json.loads(text)
        except Exception:
            start, end = text.find("{"), text.rfind("}")
            if 0 <= start < end:
                try:
                    return json.loads(text[start:end + 1])
                except Exception:
                    pass
    raise AssertionError("no JSON tool result in model messages")


def tool(name, arguments, call_id="call-1"):
    return {"choices": [{"message": {"role": "assistant", "content": "", "tool_calls": [{
        "id": call_id, "type": "function",
        "function": {"name": name, "arguments": json.dumps(arguments, ensure_ascii=False)},
    }]}}]}


class MockOpenAI:
    def __init__(self):
        self.responder = lambda payload: content("未配置场景")
        self.requests = []
        self.authorizations = []
        self.http = ThreadingHTTPServer(("127.0.0.1", 0), self._handler())
        self.thread = threading.Thread(target=self.http.serve_forever, daemon=True)
        self.thread.start()
        self.url = "http://127.0.0.1:%d/v1" % self.http.server_port

    def _handler(self):
        outer = self

        class Handler(BaseHTTPRequestHandler):
            def log_message(self, *args):
                pass

            def do_POST(self):
                size = int(self.headers.get("Content-Length", "0"))
                if size > 2000000:
                    self.send_error(413)
                    return
                payload = json.loads(self.rfile.read(size).decode("utf-8"))
                outer.requests.append(payload)
                outer.authorizations.append(self.headers.get("Authorization"))
                try:
                    result = outer.responder(payload)
                    body = json.dumps(result, ensure_ascii=False).encode("utf-8")
                    status = 200
                except Exception:
                    body = b'{"error":"mock failure"}'
                    status = 500
                self.send_response(status)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)

            def do_GET(self):
                if not self.path.endswith("/models"):
                    self.send_error(404)
                    return
                body = json.dumps({"object": "list", "data": [
                    {"id": "mock-chat", "object": "model"},
                    {"id": "mock-other", "object": "model", "name": "Mock Other"},
                ]}).encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)

        return Handler

    def close(self):
        self.http.shutdown()
        self.http.server_close()
        self.thread.join(timeout=5)


def wait_job(job_id, terminal=("completed", "error", "stopped"), timeout=10):
    deadline = time.time() + timeout
    while time.time() < deadline:
        row = assistant.get(job_id)
        if row["status"] in terminal:
            return row
        time.sleep(0.02)
    raise AssertionError("job timeout: " + json.dumps(assistant.get(job_id), ensure_ascii=False))


def png_base64():
    output = io.BytesIO()
    Image.new("RGB", (640, 480), (20, 40, 60)).save(output, "PNG")
    return base64.b64encode(output.getvalue()).decode()


@contextlib.contextmanager
def isolated():
    """Redirect every Vault location before any assistant operation."""
    with tempfile.TemporaryDirectory(prefix=".assistant-test-", dir=str(vault.BASE)) as tmp:
        top = Path(tmp)
        base = top / "app"
        library = top / "library"
        base.mkdir()
        library.mkdir()
        with contextlib.ExitStack() as stack:
            values = {"BASE": base, "ROOT": str(base), "CARDS": str(base / "cards"),
                      "ASSETS": str(base / "assets"), "CONFIG": base / "config.local.json", "GAL": ""}
            for key, value in values.items():
                stack.enter_context(patch.object(vault, key, value))
            vault.ensure_dirs()
            yield base, library


def configure(url):
    result = assistant.configure({"base_url": url, "model": "openai/mock-chat", "api_key": SECRET})
    assert result == {"configured": True, "has_key": True, "base_url": url, "model": "openai/mock-chat"}
    assert SECRET not in json.dumps(result)


def main_flow():
    with isolated() as (base, library):
        game = library / "虚构游戏（Fictional Game）"
        game.mkdir()
        (game / "play.exe").write_bytes(b"fictional executable")
        mock = MockOpenAI()
        calls = {"count": 0}
        try:
            configure(mock.url)
            cover = png_base64()

            def respond(payload):
                calls["count"] += 1
                n = calls["count"]
                if n == 1:
                    return tool("import_scan", {"folder": str(library)})
                if n == 2:
                    return tool("import_probe", {"path": str(game)})
                if n == 3:
                    return tool("import_confirm", {"path": str(game), "root": str(library),
                                                   "patch": {"title_cn": "虚构游戏", "dev": "虚构社团"}})
                if n == 4:
                    cid = latest_tool_result(payload)["ids"][0]
                    return tool("vault_card", {"action": "edit", "id": cid,
                                               "patch": {"desc": "虚构官方简介"}, "cover": cover})
                if n == 5:
                    return tool("vault_missing", {})
                return {"choices": [{"message": {"role": "assistant", "content": "已导入、补封面并生成缺口报告。"}}]}

            mock.responder = respond
            job_id = assistant.run("导入指定目录，补一张封面，再报告缺口")
            job = wait_job(job_id)
            assert job["status"] == "completed", job
            names = [s["name"] for s in job["steps"]]
            assert names == ["import_scan", "import_probe", "import_confirm", "vault_card", "vault_missing"], names
            assert all(s["status"] == "success" and s["label"] and "summary" in s for s in job["steps"])
            assert all("arguments" in s and "result" in s for s in job["steps"])
            assert job["steps"][0]["arguments"] == {"folder": str(library)}
            assert job["steps"][2]["result"]["count"] == 1
            cid = next(iter(vault.card_ids()))
            card = vault.load_card(cid)
            assert card["title_cn"] == "虚构游戏" and card["dev"] == "虚构社团"
            assert card["desc"] == "虚构官方简介" and card["assets"]["cover"]
            assert (Path(vault.ASSETS) / cid / card["assets"]["cover"]).is_file()
            assert not (game / "ai.private.json").exists() and list(game.iterdir()) == [game / "play.exe"]
            assert any(row["id"] == cid and row["gaps"] for row in vault.missing_report())
            assert len(job["changed"]) == 2 and job["error"] is None
            serialized = json.dumps(job, ensure_ascii=False)
            assert SECRET not in serialized and "api_key" not in serialized
            assert mock.authorizations == ["Bearer " + SECRET] * 6

            # Job-scoped undo: revert the edit, then archive only the imported card.
            undone = assistant.undo(job_id)
            assert undone["undone"] == 2, undone
            assert vault.load_card(cid)["archived"] is True
            assert (game / "play.exe").is_file()

            # Empty key preserves the previous secret without returning it.
            preserved = assistant.save_config({"api_key": ""})
            assert preserved["has_key"] and SECRET not in json.dumps(preserved)
            disabled = assistant.save_config({"clear": True})
            assert disabled == {"configured": False, "has_key": False, "base_url": "", "model": ""}
            assert vault.read(base / "ai.private.json")["api_key"] == ""
            assert SECRET not in json.dumps(assistant.get(job_id), ensure_ascii=False)
            try:
                assistant.run("disabled")
                raise AssertionError("disabled assistant ran")
            except ValueError:
                pass
        finally:
            mock.close()
    print("Assistant main flow OK")


def stop_retry_and_unknown():
    with isolated() as (base, library):
        mock = MockOpenAI()
        entered = threading.Event()
        release = threading.Event()
        retry_mode = threading.Event()
        unknown_count = {"value": 0}
        try:
            configure(mock.url)

            def respond(payload):
                text = current_task_text(payload)
                if "未知工具" in text:
                    unknown_count["value"] += 1
                    if unknown_count["value"] == 1:
                        return tool("lookup_contribute", {"entry": {"id": "must-not-write"}})
                    if unknown_count["value"] == 2:
                        return tool("unknown_command", {"command": "must-not-run"})
                    return content("两项危险调用均已拒绝")
                if "停止我" in text:
                    if not retry_mode.is_set():
                        entered.set()
                        assert release.wait(5)
                    return content("重试完成")

            mock.responder = respond
            stopped_id = assistant.run("停止我")
            assert entered.wait(5)
            stopped = assistant.stop(stopped_id)
            assert stopped["status"] == "stopped"
            release.set()
            stopped = wait_job(stopped_id)
            assert stopped["status"] == "stopped" and not stopped["steps"]
            assert SECRET not in json.dumps(stopped)

            retry_mode.set()
            retry_id = assistant.retry(stopped_id)
            retried = wait_job(retry_id)
            assert retried["status"] == "completed" and retried["retry_of"] == stopped_id
            assert retried["session_id"] == stopped["session_id"] == "default"
            assert retried["messages"][0] == {"role": "user", "content": "停止我"}

            unknown_id = assistant.run("未知工具")
            unknown = wait_job(unknown_id)
            assert unknown["status"] == "completed"
            assert [s["status"] for s in unknown["steps"]] == ["error", "error"]
            assert "白名单" in unknown["steps"][0]["summary"]
            assert not (base / "lookup-contributions").exists()
            assert SECRET not in json.dumps(unknown)

            for name, args in [
                ("lookup_contribute", {"entry": {}}),
                ("vault_card", {"action": "archive", "id": "x"}),
                ("vault_card", {"action": "restore", "id": "x"}),
                ("vault_group", {"action": "delete", "id": "x"}),
                ("shell", {"command": "echo no"}),
                ("python", {"code": "print(1)"}),
            ]:
                try:
                    ai_capabilities.dispatch(name, args)
                    raise AssertionError("dangerous tool accepted: " + name)
                except ValueError:
                    pass
        finally:
            release.set()
            mock.close()
    print("Assistant stop/retry/denial OK")


def batch_confirmation_and_bridge():
    with isolated() as (base, library):
        games = []
        for name in ("虚构一", "虚构二"):
            game = library / name
            game.mkdir()
            (game / "play.exe").write_bytes(b"x")
            games.append(str(game))
        mock = MockOpenAI()
        counts = {"deny": 0, "approve": 0}
        try:
            configure(mock.url)

            def respond(payload):
                text = current_task_text(payload)
                key = "deny" if "拒绝批量" in text else "approve"
                counts[key] += 1
                if counts[key] == 1:
                    return tool("import_confirm", {"paths": games, "root": str(library)})
                return content("批量流程结束")

            mock.responder = respond
            denied_id = assistant.run("拒绝批量")
            denied = wait_job(denied_id, terminal=("needs_confirmation",))
            assert denied["confirmation"]["details"]["count"] == 2 and not vault.card_ids()
            assistant.confirm(denied_id, False)
            denied = wait_job(denied_id)
            assert denied["status"] == "stopped" and denied["error"] == "用户未批准此操作"
            assert not vault.card_ids()

            approved_id = assistant.run("批准批量")
            approved = wait_job(approved_id, terminal=("needs_confirmation",))
            assert approved["status"] == "needs_confirmation" and not vault.card_ids()
            assistant.confirm(approved_id, True)
            approved = wait_job(approved_id)
            assert approved["status"] == "completed" and len(vault.card_ids()) == 2
            assert approved["steps"][0]["status"] == "success"

            # Fixed bridge dispatch works, while its error channel exposes no traceback.
            output = io.StringIO()
            with contextlib.redirect_stdout(output):
                code = assistant_bridge.main(json.dumps({"tool": "vault_stats", "arguments": {}}))
            assert code == 0 and json.loads(output.getvalue())["result"]["total"] == 2
            output = io.StringIO()
            with contextlib.redirect_stdout(output):
                code = assistant_bridge.main(json.dumps({"tool": "shell", "arguments": {"command": "bad"}}))
            error = json.loads(output.getvalue())
            assert code == 1 and not error["ok"] and "Traceback" not in error["error"]

            # Undo reverses both imports and never removes source game folders.
            undone = assistant.undo(approved_id)
            assert undone["undone"] == 2
            assert all(vault.load_card(cid)["archived"] for cid in vault.card_ids())
            assert all(Path(game).joinpath("play.exe").is_file() for game in games)
        finally:
            mock.close()
    print("Assistant confirmation/bridge OK")


def inverse_operations_and_rollback():
    with isolated() as (base, library):
        dispatcher = ai_capabilities.dispatcher
        job_id = "fictional-inverse-job"
        created = dispatcher.dispatch("vault_card", {"action": "create", "patch": {"title_cn": "虚构名片"}},
                                      job_id=job_id)
        cid = created["id"]
        dispatcher.dispatch("vault_group", {"action": "create", "name": "虚构分组"}, job_id=job_id)
        dispatcher.dispatch("vault_group", {"action": "add_game", "id": "虚构分组", "card_id": cid},
                            job_id=job_id)
        dispatcher.dispatch("vault_group", {"action": "rename", "id": "虚构分组", "name": "改名"},
                            job_id=job_id)
        dispatcher.dispatch("vault_group", {"action": "set_color", "id": "改名", "color": "#112233"},
                            job_id=job_id)
        (base / "studios").mkdir()
        vault.write(base / "studios" / "fiction.json", {"id": "fiction", "name_cn": "虚构厂商",
                                                        "desc": "", "homepage": "", "links": {}})
        studio = dispatcher.dispatch("vault_studio", {"id": "fiction"}, job_id=job_id)
        dispatcher.dispatch("vault_studio", {"id": "fiction", "expected": studio["revision"],
                                             "patch": {"desc": "虚构简介"}}, job_id=job_id)
        undone = dispatcher.undo(job_id)
        assert undone["undone"] == 6, undone
        assert vault.groups() == [] and vault.load_card(cid)["archived"]
        assert dispatcher.dispatch("vault_studio", {"id": "fiction"})["desc"] == ""

        good = library / "部分成功"
        good.mkdir()
        (good / "play.exe").write_bytes(b"x")
        try:
            dispatcher.dispatch("import_confirm", {"paths": [str(good), str(library / "不存在")],
                                                   "root": str(library)}, job_id="rollback", allow_batch=True)
            raise AssertionError("partial import unexpectedly succeeded")
        except ValueError as exc:
            assert "已归档回滚" in str(exc)
        imported = [vault.load_card(cid) for cid in vault.card_ids() if cid != created["id"]]
        assert len(imported) == 1 and imported[0]["archived"]
        assert (good / "play.exe").is_file()
    print("Assistant inverse/rollback OK")


def persistent_journal_across_instances():
    with isolated() as (base, library):
        assistant.configure({"base_url": "https://example.com", "model": "mock", "api_key": SECRET})
        game = library / "跨进程导入"
        game.mkdir()
        (game / "play.exe").write_bytes(b"x")

        def bridge_request(name, arguments):
            output = io.StringIO()
            with contextlib.redirect_stdout(output):
                code = assistant_bridge.main(json.dumps({"tool": name, "arguments": arguments}))
            return code, json.loads(output.getvalue())

        code, imported = bridge_request("import_confirm", {"path": str(game), "root": str(library)})
        assert code == 0 and imported["ok"]
        cid = imported["result"]["ids"][0]
        journal = base / "ai-undo.private.json"
        assert journal.is_file() and SECRET not in journal.read_text(encoding="utf-8")

        # Fresh dispatchers simulate independent DSH Python processes. Undo the
        # latest edit first, then archive the imported card on a second request.
        code, edited = bridge_request("vault_card", {
            "action": "edit", "id": cid, "patch": {"desc": "桥接后的补充"},
            "expected": imported["result"]["created"][0]["revision"],
        })
        assert code == 0 and edited["ok"]
        second = ai_capabilities.CapabilityDispatcher()
        undone_edit = second.dispatch("vault_card", {
            "action": "undo", "id": cid, "expected": edited["result"]["revision"],
        }, job_id="bridge")
        assert not undone_edit.get("archived") and vault.load_card(cid)["desc"] == ""
        third = ai_capabilities.CapabilityDispatcher()
        undone_create = third.dispatch("vault_card", {
            "action": "undo", "id": cid, "expected": undone_edit["revision"],
        }, job_id="bridge")
        assert undone_create["archived"] and vault.load_card(cid)["archived"]

        first = ai_capabilities.CapabilityDispatcher()
        first.dispatch("vault_group", {"action": "create", "name": "跨实例分组"}, job_id="groups")
        first.dispatch("vault_group", {"action": "rename", "id": "跨实例分组", "name": "跨实例改名"},
                       job_id="groups")
        second = ai_capabilities.CapabilityDispatcher()
        renamed = second.dispatch("vault_group", {"action": "undo", "id": "跨实例改名"}, job_id="groups")
        assert renamed["undo_of"] and vault.groups()[0]["name"] == "跨实例分组"
        third = ai_capabilities.CapabilityDispatcher()
        created_group = third.dispatch("vault_group", {"action": "undo", "id": "跨实例分组"}, job_id="groups")
        assert created_group["undo_of"] and vault.groups() == []

        (base / "studios").mkdir()
        vault.write(base / "studios" / "fiction.json", {"id": "fiction", "name_cn": "虚构厂商",
                                                        "desc": "旧简介", "homepage": "", "links": {}})
        studio = first.dispatch("vault_studio", {"id": "fiction"})
        changed_studio = first.dispatch("vault_studio", {"id": "fiction", "expected": studio["revision"],
                                                         "patch": {"desc": "新简介"}}, job_id="studio")
        fourth = ai_capabilities.CapabilityDispatcher()
        undone_studio = fourth.dispatch("vault_studio", {"id": "fiction", "undo": True,
                                                         "expected": changed_studio["revision"]}, job_id="studio")
        assert undone_studio["undo_of"]
        assert fourth.dispatch("vault_studio", {"id": "fiction"})["desc"] == "旧简介"

        saved = vault.read(journal)
        assert saved["version"] == 1 and {"bridge", "groups", "studio"} <= set(saved["jobs"])
        assert all(op["undone"] for job in ("bridge", "groups", "studio") for op in saved["jobs"][job])
        assert SECRET not in json.dumps(saved, ensure_ascii=False)

        # Corruption blocks writes and the unknown bytes are never replaced.
        broken = b"{broken-journal"
        journal.write_bytes(broken)
        before_ids = vault.card_ids()
        try:
            first.dispatch("import_confirm", {"path": str(game)}, job_id="corrupt")
            raise AssertionError("corrupt journal was overwritten")
        except ValueError as exc:
            assert "日志损坏" in str(exc)
        assert journal.read_bytes() == broken and vault.card_ids() == before_ids
    print("Assistant persistent journal OK")


def bulk_overwrite_confirmation():
    with isolated() as (base, library):
        cards = []
        for index in range(3):
            result = vault.edit_card("create", patch={"title_cn": "覆盖卡%d" % index,
                                                      "desc": "旧简介%d" % index})
            cards.append(result["id"])
        first, second, third = cards
        dispatcher = ai_capabilities.CapabilityDispatcher()

        # Filling empty fields on any number of cards does not require confirmation.
        dispatcher.dispatch("vault_card", {"action": "edit", "id": first,
                                           "patch": {"notes": "补充一"}}, job_id="fill-empty")
        dispatcher.dispatch("vault_card", {"action": "edit", "id": second,
                                           "patch": {"notes": "补充二"}}, job_id="fill-empty")

        # Dry runs neither write nor count as the first actual overwrite.
        for cid in (first, second):
            preview = dispatcher.dispatch("vault_card", {"action": "edit", "id": cid,
                                                         "patch": {"desc": "预览"}, "dry_run": True},
                                          job_id="dry-run")
            assert preview["dry_run"]
        dispatcher.dispatch("vault_card", {"action": "edit", "id": first,
                                           "patch": {"desc": "第一次实际覆盖"}}, job_id="dry-run")
        try:
            dispatcher.dispatch("vault_card", {"action": "edit", "id": second,
                                               "patch": {"desc": "第二次实际覆盖"}}, job_id="dry-run")
            raise AssertionError("second-card overwrite did not require confirmation")
        except ai_capabilities.ConfirmationRequired as exc:
            assert exc.details["operation"] == "bulk_overwrite" and exc.details["count"] == 2
            assert set(exc.details["ids"]) == {first, second}
        assert vault.load_card(second)["desc"] == "旧简介1"

        # Bridge has no approval channel and reports a structured, visible refusal.
        def bridge_edit(cid, text):
            output = io.StringIO()
            request = {"tool": "vault_card", "arguments": {"action": "edit", "id": cid,
                                                           "patch": {"desc": text}}}
            with contextlib.redirect_stdout(output):
                code = assistant_bridge.main(json.dumps(request))
            return code, json.loads(output.getvalue())

        code, result = bridge_edit(first, "桥接第一张")
        assert code == 0 and result["ok"]
        code, result = bridge_edit(second, "桥接第二张")
        assert code == 1 and result["needs_confirmation"] and "没有批准通道" in result["error"]
        assert result["details"]["count"] == 2 and vault.load_card(second)["desc"] == "旧简介1"

        # Replacing an existing cover is guarded exactly like a text overwrite.
        for cid in (first, second):
            vault.edit_card("edit", cid, {}, cover=png_base64())
        dispatcher.dispatch("vault_card", {"action": "edit", "id": first, "cover": png_base64()},
                            job_id="covers")
        try:
            dispatcher.dispatch("vault_card", {"action": "edit", "id": second, "cover": png_base64()},
                                job_id="covers")
            raise AssertionError("second-card cover overwrite did not require confirmation")
        except ai_capabilities.ConfirmationRequired as exc:
            assert exc.details["operation"] == "bulk_overwrite"

        mock = MockOpenAI()
        calls = {"count": 0}
        try:
            configure(mock.url)

            def respond(payload):
                calls["count"] += 1
                n = calls["count"]
                if n == 1:
                    return tool("vault_card", {"action": "edit", "id": first,
                                               "patch": {"desc": "模型覆盖一"}})
                if n == 2:
                    return tool("vault_card", {"action": "edit", "id": second,
                                               "patch": {"desc": "模型覆盖二"}})
                if n == 3:
                    return tool("vault_card", {"action": "edit", "id": third,
                                               "patch": {"notes": "只补空字段"}})
                if n == 4:
                    # One approval authorizes subsequent bulk overwrites in this job.
                    return tool("vault_card", {"action": "edit", "id": third,
                                               "patch": {"desc": "模型覆盖三"}})
                return content("批量覆盖已按确认完成")

            mock.responder = respond
            job_id = assistant.run("依次更新三张虚构名片")
            pending = wait_job(job_id, terminal=("needs_confirmation",))
            assert pending["confirmation"]["details"]["count"] == 2
            assert pending["confirmation"]["details"]["ids"] == [first, second]
            assert vault.load_card(second)["desc"] == "旧简介1"
            assistant.confirm(job_id, True)
            completed = wait_job(job_id)
            assert completed["status"] == "completed", completed
            assert [step["status"] for step in completed["steps"]] == ["success"] * 4
            assert vault.load_card(first)["desc"] == "模型覆盖一"
            assert vault.load_card(second)["desc"] == "模型覆盖二"
            assert vault.load_card(third)["desc"] == "模型覆盖三"
            assert vault.load_card(third)["notes"] == "只补空字段"
        finally:
            mock.close()
    print("Assistant bulk overwrite protection OK")


def sessions_and_scope():
    with isolated() as (base, library):
        mock = MockOpenAI()
        try:
            configure(mock.url)

            def respond(payload):
                text = request_text(payload)
                if "第二轮任务" in text:
                    assert "第一轮问题" in text and "第一轮回答" in text
                    return content("第二轮回答")
                if "其他会话任务" in text:
                    assert "第一轮问题" not in text and "第一轮回答" not in text
                    return content("其他会话回答")
                if "第一轮问题" in text:
                    return content("第一轮回答")
                raise AssertionError("unknown session fixture: " + text[-500:])

            mock.responder = respond
            scope = {"path": str(library), "kind": "root"}
            first_id = assistant.run("第一轮问题", session_id="session_a", scope=scope)
            first = wait_job(first_id)
            assert first["status"] == "completed", first
            assert first["session_id"] == "session_a" and first["scope"] == scope
            escaped_library = json.dumps(str(library), ensure_ascii=False)[1:-1]
            assert escaped_library in request_text(mock.requests[0])
            assert '"kind": "root"' in request_text(mock.requests[0])

            before_second = len(mock.requests)
            second_id = assistant.run("第二轮任务", session_id="session_a")
            second = wait_job(second_id)
            assert second["status"] == "completed", second
            assert len(mock.requests) == before_second + 1
            second_payload = mock.requests[before_second]
            second_text = request_text(second_payload)
            assert "第一轮问题" in second_text and "第一轮回答" in second_text
            assert second["messages"][-1]["content"] == "第二轮回答"

            other_id = assistant.run("其他会话任务", session_id="session_b")
            other = wait_job(other_id)
            assert other["status"] == "completed", other
            restored_a = assistant.get_session("session_a")
            restored_b = assistant.get_session("session_b")
            assert [job["id"] for job in restored_a["jobs"]] == [first_id, second_id]
            assert [job["id"] for job in restored_b["jobs"]] == [other_id]
            assert assistant.get_session("unknown")["jobs"] == []
            with patch.object(assistant, "CONTEXT_TURNS", 2):
                follow = wait_job(assistant.run("第二轮任务再说一次", session_id="session_a"))
                assert follow.get("compacted") and follow["status"] == "completed", follow
                text = request_text(mock.requests[-1])
                assert "旧对话节选" in text and "第二轮回答" in text and escaped_library not in text
                assert "其他会话回答" not in text
            for bad in ("bad session", "x" * 65, "../default"):
                try:
                    assistant.get_session(bad)
                    raise AssertionError("unsafe session id accepted")
                except ValueError:
                    pass
        finally:
            mock.close()
    print("Assistant sessions/scope OK")


def config_validation():
    with isolated() as (base, library):
        assert assistant.config_status() == {"configured": False, "has_key": False,
                                             "base_url": "", "model": ""}
        runtime_status = assistant.status()
        assert runtime_status["runtime"]["name"] == "smolagents"
        assert "deepseek" not in json.dumps(runtime_status).lower()
        for url in ("http://example.com", "file:///tmp/x", "https://user:pass@example.com",
                    "http://192.168.1.2", "https://example.com/v1?key=x"):
            try:
                assistant.configure({"base_url": url, "api_key": SECRET})
                raise AssertionError("unsafe endpoint accepted: " + url)
            except ValueError:
                pass
        for host in ("http://localhost:1234", "http://127.0.0.1:1234", "http://[::1]:1234",
                     "https://api.deepseek.com"):
            result = assistant.configure({"base_url": host, "model": "m", "api_key": SECRET})
            assert result["configured"] and SECRET not in json.dumps(result)
        assert "api_key" not in assistant.config_status()
        empty_base = assistant.configure({"base_url": "", "model": "openai/mock-chat", "api_key": SECRET})
        assert empty_base["configured"] and empty_base["base_url"] == ""
        assert empty_base["model"] == "openai/mock-chat"
        assistant.configure({"clear": True})
        try:
            assistant.run("清 Key 后必须拒绝")
            raise AssertionError("run accepted a cleared key")
        except ValueError:
            pass
        # Provider-native model IDs are normalized for LiteLLM without changing what the user sees.
        assert assistant._normalize_model("deepseek-flash", "https://api.deepseek.com") == "deepseek/deepseek-flash"
        assert assistant._normalize_model("deepseek/deepseek-flash", "https://api.deepseek.com") == "deepseek/deepseek-flash"
        assert assistant._normalize_model("gpt-5-mini", "https://api.openai.com/v1") == "openai/gpt-5-mini"
        assert assistant._normalize_model("mock-chat", "http://127.0.0.1:1234/v1") == "openai/mock-chat"
        assert assistant._normalize_model("custom-model", "") == "custom-model"
        mock = MockOpenAI()
        try:
            listed = assistant.list_models(mock.url, SECRET)
            assert [row["id"] for row in listed["models"]] == ["mock-chat", "mock-other"]
            mock.responder = lambda payload: {"choices": [{"message": {"role": "assistant", "content": "OK"},
                                                              "finish_reason": "stop"}]}
            tested = assistant.test_connection(mock.url, "mock-chat", SECRET)
            assert tested["ok"] and tested["model"] == "mock-chat"
            assert tested["runtime_model"] == "openai/mock-chat"
            mock.responder = lambda payload: (_ for _ in ()).throw(RuntimeError("upstream failed"))
            try:
                assistant.test_connection(mock.url, "mock-chat", SECRET)
                raise AssertionError("test_connection accepted HTTP 500")
            except ValueError as exc:
                assert "HTTP 500" in str(exc)
        finally:
            mock.close()
    print("Assistant config validation OK")


def web_tools():
    import assistant_web
    sample_bing = ('<li class="b_algo"><h2><a href="https://zzz.mihoyo.com/main/">绝区零官网</a></h2>'
                   '<p>米哈游都市动作冒险游戏</p></li>'
                   '<li class="b_algo"><h2><a href="https://ys.mihoyo.com/">原神官网</a></h2>'
                   '<p>开放世界冒险 RPG</p></li>')
    rows = assistant_web.parse_bing(sample_bing, 5)
    assert rows[0]["url"] == "https://zzz.mihoyo.com/main/" and "绝区零" in rows[0]["title"]
    assert len(rows) == 2
    page = ('<html><head><title>绝区零官网</title>'
            '<meta property="og:title" content="绝区零">'
            '<meta property="og:description" content="都市动作冒险游戏">'
            '<meta property="og:image" content="/cover.png"></head>'
            '<body><script>bad()</script><p>欢迎来到新艾利都</p><img src="/logo.png"></body></html>')
    parser = assistant_web._PageParser(); parser.feed(page)
    assert parser.finish() == "欢迎来到新艾利都"
    parser.feed('<a href="/work#info">作品介绍</a><a href="javascript:void(0)">忽略</a>')
    extracted = assistant_web._extract("x" * 5000 + "Developer: Test", parser.links,
                                       "https://example.org/", 500, "developer")
    assert "Developer: Test" in extracted["text"]
    assert extracted["links"] == [{"title": "作品介绍", "url": "https://example.org/work"}]
    assert assistant_web._extract("", [], "https://example.org/", 500, "")["notice"]
    validate = ai_capabilities.validate_arguments
    assert validate("find_game", {"query": "test", "steam": None}) == {"query": "test"}
    assert validate("vault_list", {"status": None}) == {}
    assert validate("vault_card", {"action": "edit", "expected": None, "patch": {"rating": None}}) == {
        "action": "edit", "patch": {"rating": None}}
    for args in ({"query": None}, {"query": "x", "unknown": None}):
        try:
            validate("find_game", args)
            raise AssertionError("invalid argument accepted")
        except ValueError:
            pass
    fields = ai_capabilities.TOOLS["vault_card"]["inputSchema"]["properties"]["patch"]["properties"]
    assert fields["sources"]["items"]["type"] == "string" and "exe" not in fields
    # Loopback is blocked unless explicitly enabled for tests.
    os.environ.pop("GAMEVAULT_WEB_ALLOW_LOCAL", None)
    try:
        assistant_web._check_public_url("http://127.0.0.1:1/page")
        raise AssertionError("loopback accepted")
    except ValueError:
        pass
    from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *args): pass
        def do_GET(self):
            body = (sample_bing if self.path.startswith("/search") else page).encode("utf-8")
            self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body))); self.end_headers(); self.wfile.write(body)
    http = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=http.serve_forever, daemon=True).start()
    old_bing, old_duck = assistant_web.BING_URL, assistant_web.DUCK_URL
    os.environ["GAMEVAULT_WEB_ALLOW_LOCAL"] = "1"
    try:
        base = "http://127.0.0.1:%d" % http.server_port
        assistant_web.BING_URL = base + "/search"
        assistant_web.DUCK_URL = base + "/search"
        found = assistant_web.search("绝区零 官网", 3)
        assert found and found[0]["url"].startswith("https://zzz.mihoyo.com")
        fetched = assistant_web.fetch(base + "/page", 1000)
        assert fetched["title"] == "绝区零" and fetched["description"] == "都市动作冒险游戏"
        assert fetched["image"] == base + "/cover.png" and "新艾利都" in fetched["text"]
        assert "bad()" not in fetched["text"]
    finally:
        os.environ.pop("GAMEVAULT_WEB_ALLOW_LOCAL", None)
        assistant_web.BING_URL, assistant_web.DUCK_URL = old_bing, old_duck
        http.shutdown(); http.server_close()
    names = [tool.name for tool in assistant._build_tools({"current_job": None})]
    assert "web_search" in names and "web_fetch" in names and "find_game" in names
    assert {"shell","python"} <= set(names) and "read_file" not in names
    print("Assistant web tools OK")


def image_only_and_preview():
    with isolated():
        made=vault.edit_card("create",patch={"title_cn":"Fixture"})
        cid=made["id"]
        job=dict(id="cover",steps=[],messages=[],changed=[],_stop=threading.Event())
        raw=io.BytesIO()
        Image.effect_noise((960,640),70).save(raw,"JPEG",quality=90)
        photo=base64.b64encode(raw.getvalue()).decode()
        assert len(photo)>ai_capabilities.MAX_ARGUMENT_CHARS
        assistant._execute_tool(job,"vault_card",dict(action="edit",id=cid,expected=made["revision"],cover=photo))
        card=vault.load_card(cid)
        assert card["assets"]["cover"] and len(job["changed"])==1
        snapshot={p:p.read_bytes() for p in vault.BASE.rglob("*") if p.is_file()}
        result=json.loads(assistant._execute_tool(job,"vault_card",dict(action="undo",id=cid,dry_run=True)))
        assert result["dry_run"] and len(job["changed"])==1
        assert snapshot=={p:p.read_bytes() for p in vault.BASE.rglob("*") if p.is_file()}


def cover_protocol():
    with isolated() as (base, _):
        mock = MockOpenAI()
        try:
            configure(mock.url)
            folder = base / "assets" / "demo"
            folder.mkdir(parents=True, exist_ok=True)
            (folder / "old.png").write_bytes(base64.b64decode(png_base64()))
            vault.write(base / "cards/demo.json", {"id":"demo","title_cn":"演示","status":"pending",
                        "assets":{"cover":"old.png","shots":[]}})
            def respond(payload):
                n = len(mock.requests)
                if n == 1:
                    return {"choices":[{"message":{"role":"assistant","content":"<｜｜DSML｜｜ calls>shell"}}]}
                if n == 2:
                    return tool("vault_get", {"id":"demo"})
                if n == 3:
                    return tool("image", {"action":"view","path":"assets/demo/old.png\nhttps://example.org/new.jpg"})
                if n == 4:
                    return tool("vault_card", {"action":"edit","id":"demo",
                              "cover":json.loads(request_text(payload).rsplit("Observation:", 1)[-1])["pictures"][1]["path"]})
                if n == 5:
                    return tool("python", {"code":"raise SystemExit(7)"})
                return content("检查结束")
            mock.responder = respond
            image = io.BytesIO()
            Image.new("RGB", (1920, 1080), (80, 100, 20)).save(image, "JPEG")
            with patch.object(assistant.assistant_tools, "image_bytes", return_value=image.getvalue()):
                jid = assistant.run("比较并更换演示封面")
                job = wait_job(jid, timeout=30)
            assert job["status"] == "completed", job.get("error")
            assert len(mock.requests) == 6
            assert job["changed"] and vault.load_card("demo")["assets"]["cover"] != "old.png"
            assistant.undo(jid)
            assert vault.load_card("demo")["assets"]["cover"] == "old.png"
            assert "DSML" not in str(job)
            assert "image_paths" in request_text(mock.requests[2])
            assert str(mock.requests[3]["messages"]).count("data:image/") == 2
            assert job["steps"][-1]["status"] == "error"
            first = mock.requests[0]
            assert first["tools"] and "notional tools" not in request_text(first)
            assert "GameVault" in request_text(first)
            print("Native tools, cover input, DSML recovery and exit status OK")
        finally:
            mock.close()


def usage_reporting():
    from types import SimpleNamespace
    with isolated() as (base, _):
        mock = MockOpenAI()
        try:
            configure(mock.url)
            def respond(payload):
                row = content("用量测试")
                row["usage"] = {"prompt_tokens": 321, "completion_tokens": 45, "total_tokens": 366}
                return row
            mock.responder = respond
            job = wait_job(assistant.run("测试用量"))
            assert job["status"] == "completed", job
            usage = job["usage"]
            assert usage["calls"] >= 1 and usage["input_tokens"] >= 321 and usage["output_tokens"] >= 45, usage
            row = {"id": "price", "usage": assistant._empty_usage()}
            assistant._record_usage(row, SimpleNamespace(input_tokens=1000, output_tokens=100), "deepseek/deepseek-flash")
            priced = row["usage"]
            assert priced["context_limit"] == 1000000 and priced["cost_known"] and priced["cost_usd"] > 0, priced
            assert assistant._clean_usage(priced) == priced
            print("Assistant usage reporting OK")
        finally:
            mock.close()


def process_messages():
    with isolated() as (base, _):
        mock=MockOpenAI()
        try:
            configure(mock.url)
            def respond(req):
                row=tool("files",{"action":"read","path":"absent.txt"})
                if len(mock.requests)==1:
                    row["choices"][0]["message"]["content"]="<think>hidden</think>我先核对文件。"
                return row
            mock.responder=respond
            job=wait_job(assistant.run("检查文件"),timeout=20)
            lines=[m for m in job["messages"] if m["role"]=="progress"]
            assert any(m["content"]=="我先核对文件。" for m in lines)
            assert any(m.get("failure") for m in lines)
            assert len(mock.requests)==2 and "两次" in job["messages"][-1]["content"],job["status"]
            assert "hidden" not in str(lines)
            assert len(assistant._tool_json("x"*40000))<3700
        finally:
            mock.close()


def check():
    process_messages()
    cover_protocol()
    usage_reporting()
    image_only_and_preview()
    main_flow()
    stop_retry_and_unknown()
    batch_confirmation_and_bridge()
    inverse_operations_and_rollback()
    persistent_journal_across_instances()
    bulk_overwrite_confirmation()
    sessions_and_scope()
    config_validation()
    web_tools()
    print("Assistant tests OK")


if __name__ == "__main__":
    check()

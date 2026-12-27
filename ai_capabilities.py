# -*- coding: utf-8 -*-
"""Restricted, shared capabilities for the optional built-in assistant.

This module deliberately does not expose MCP's contribution, archive/restore,
version, arbitrary lookup-draft, or group-delete operations.  All card, studio,
group and import writes go through the existing Vault/Catalog functions.
"""
import argparse
import contextlib
import copy
import importlib.util
import io
import json
import re
import sys
import threading
import uuid
from pathlib import Path

import catalog
import vault


MAX_ARGUMENT_CHARS = 120000
MAX_TOOL_ROUNDS = 12


def _schema(description, properties=None, required=None):
    return {
        "name": description[0],
        "description": description[1],
        "inputSchema": {
            "type": "object",
            "properties": properties or {},
            "required": required or [],
            "additionalProperties": False,
        },
    }


def _card_patch(fields):
    props = {}
    for key in sorted(fields):
        if key in catalog.LISTS or key in catalog.ROWS:
            rule = {"type": "array", "items": {"type": "string" if key in catalog.LISTS else "object"}}
        elif key == "links":
            rule = {"type": "object", "additionalProperties": {"type": "string"},
                    "description": "平台名到完整官网或商店 URL 的映射"}
        elif key == "_assets":
            rule = {"type": "object", "properties": {"cover": {"type": "string", "description": "官方封面图片 URL"}}}
        elif key in ("rating", "sales"):
            rule = {"type": "number", "minimum": 0}
            if key == "rating":
                rule["maximum"] = 5
        else:
            rule = {"type": "boolean" if key == "update_available" else "string"}
        props[key] = rule
    return {"type": "object", "properties": props, "additionalProperties": False,
            "description": "仅提交已核实且需要改变的字段。title_cn 展示名，title_jp 原名，dev 开发商，desc 简介。未知字段省略。"}


TOOL_DEFS = [vault.research.QUERY,
    _schema(("find_game", "查询公共线索及 DLsite/Steam 官方线索；只把结果当线索，不可编造或自动贡献。"), {
        "query": {"type": "string", "description": "游戏原名、中文名或平台 ID"},
        "dlsite": {"type": "boolean", "default": True},
        "steam": {"type": "boolean", "default": True},
    }, ["query"]),
    _schema(("dlsite_probe", "读取指定 RJ/VJ 号的 DLsite 官方商品页线索。"), {
        "rj": {"type": "string"}}, ["rj"]),
    _schema(("steam_probe", "读取指定 Steam appid 的官方商店线索。"), {
        "appid": {"type": "string"}}, ["appid"]),
    _schema(("vault_list", "列出本地名片摘要，可按状态过滤。"), {
        "status": {"type": "string", "enum": ["pending", "draft", "verified", "needs-review", "ignored"]}}),
    _schema(("vault_get", "读取一张本地名片；编辑前使用它取得准确 ID 和 revision。"), {
        "id": {"type": "string"}}, ["id"]),
    _schema(("vault_missing", "生成所有名片的资料与封面缺口报告。")),
    _schema(("vault_validate", "校验名片及别名、分组一致性。")),
    _schema(("vault_identify", "只读扫描一张名片对应游戏目录内的识别线索，不写入游戏目录。"), {
        "id": {"type": "string"}}, ["id"]),
    _schema(("vault_stats", "统计本地名片状态。")),
    _schema(("vault_doctor", "检查名片、图片及关联数据完整性。")),
    _schema(("vault_export", "通过现有导出逻辑刷新离线界面数据。")),
    _schema(("vault_card", "创建需 patch.title_cn；编辑需 id 和 expected，先 vault_get。可 dry_run 预览。只允许单卡操作；禁止 archive/restore/delete，禁止批量覆盖。编辑使用准确 ID，普通字段可按用户要求覆盖；cover 为 base64 图片，_assets.cover 为官方图片 URL。"), {
        "action": {"type": "string", "enum": ["create", "edit", "undo"]},
        "id": {"type": "string"},
        "patch": _card_patch(catalog.EDITABLE | {"_assets"}),
        "cover": {"type": "string", "description": "单张封面的 base64 数据，不是文件路径"},
        "expected": {"type": "string", "description": "读取到的 revision，用于避免过期覆盖"},
        "dry_run": {"type": "boolean"},
    }, ["action"]),
    _schema(("vault_studio", "列出、读取或补充一个已有厂商。修改必须提供 expected revision；只允许 desc/homepage/links，不修改 logo。undo=true 时只撤销该厂商最近一次 AI 修改。"), {
        "id": {"type": "string"},
        "expected": {"type": "string"},
        "undo": {"type": "boolean", "description": "仅在用户明确要求撤销时使用；需要 id 和 expected"},
        "patch": {"type": "object", "properties": {
            "desc": {"type": "string"},
            "homepage": {"type": "string"},
            "links": {"type": "object", "additionalProperties": {"type": "string"}},
        }, "additionalProperties": False},
    }),
    _schema(("vault_group", "管理自定义分组：list/create/rename/set_color/add_game/remove_game/undo。禁止直接 delete；undo 只撤销该分组最近一次 AI 修改。"), {
        "action": {"type": "string", "enum": ["list", "create", "rename", "set_color", "add_game", "remove_game", "undo"]},
        "id": {"type": "string"}, "name": {"type": "string"},
        "color": {"type": "string"}, "desc": {"type": "string"},
        "card_id": {"type": "string"},
    }, ["action"]),
    _schema(("card_alias_resolve", "按准确 ID、别名或唯一标题解析名片 ID。"), {
        "id": {"type": "string"}}, ["id"]),
    _schema(("import_scan", "只读列出批量根目录下的一级游戏目录，不创建名片。"), {
        "folder": {"type": "string"}}, ["folder"]),
    _schema(("import_probe", "只读探测单个游戏文件夹或 .exe，不写入任何文件。"), {
        "path": {"type": "string"}}, ["path"]),
    _schema(("import_confirm", "导入一个 path，或用 paths 批量导入 scan 的结果；root 为批量根目录。批量导入必须由用户确认。只创建 pending 名片，不写游戏目录。"), {
        "path": {"type": "string"},
        "paths": {"type": "array", "items": {"type": "string"}, "maxItems": 50},
        "root": {"type": "string"},
        "patch": _card_patch(vault.IMPORT_FIELDS),
        "cover": {"type": "string", "description": "仅单作品导入时使用的 base64 封面"},
    }),
]

TOOLS = {row["name"]: row for row in TOOL_DEFS}
MUTATING_TOOLS = {"vault_card", "vault_studio", "vault_group", "import_confirm", "vault_export"}


class ConfirmationRequired(RuntimeError):
    """Internal control flow: the assistant must ask its user before continuing."""

    def __init__(self, message, details=None):
        super().__init__(message)
        self.details = details or {}


def _capture(fn, *args):
    log = io.StringIO()
    with contextlib.redirect_stdout(log):
        try:
            status = fn(*args)
        except SystemExit as exc:
            status = exc.code
    if status:
        raise ValueError(log.getvalue().strip() or "操作失败")
    return log.getvalue().strip()


def _check_type(value, kind):
    valid = {
        "string": lambda x: isinstance(x, str),
        "boolean": lambda x: type(x) is bool,
        "object": lambda x: isinstance(x, dict),
        "array": lambda x: isinstance(x, list),
        "number": lambda x: type(x) in (int, float),
        "integer": lambda x: type(x) is int,
    }.get(kind)
    return valid is None or valid(value)


def validate_arguments(name, arguments):
    if name not in TOOLS:
        raise ValueError("工具不在 AI 白名单中: " + str(name)[:80])
    args = arguments or {}
    if not isinstance(args, dict):
        raise ValueError("工具参数必须是 JSON 对象")
    # Binary attachments have their own limit, independent of the text budget.
    text_args=args
    if name in ("vault_card","import_confirm") and isinstance(args.get("cover"),str):
        if len(args["cover"])>11_000_000:
            raise ValueError("封面过大，请使用 8 MB 以内的图片")
        text_args={k:v for k,v in args.items() if k!="cover"}
    if len(json.dumps(text_args, ensure_ascii=False)) > MAX_ARGUMENT_CHARS:
        raise ValueError("工具参数过大")
    schema = TOOLS[name]["inputSchema"]
    props = schema["properties"]
    if set(args) - set(props):
        raise ValueError("包含未授权参数: " + ", ".join(sorted(set(args) - set(props))))
    # Providers may emit null for omitted optional arguments. Preserve nested patch values.
    args = {k: v for k, v in args.items() if v is not None or k in schema["required"]}
    missing = set(schema["required"]) - set(args)
    if missing:
        raise ValueError("缺少参数: " + ", ".join(sorted(missing)))
    for key, value in args.items():
        rule = props[key]
        if not _check_type(value, rule.get("type")):
            raise ValueError("参数类型错误: " + key)
        if "enum" in rule and value not in rule["enum"]:
            raise ValueError("参数取值无效: " + key)
    for key in ("query", "id", "path", "folder", "rj", "appid"):
        if key in args and (not args[key].strip() or len(args[key]) > 4096):
            raise ValueError("参数为空或过长: " + key)
    return args


_journal_lock = threading.RLock()


class CapabilityDispatcher:
    """Whitelist dispatcher with a persistent, per-job inverse-operation journal."""

    def __init__(self, vault_module=None, find_module=None, dlsite_module=None,
                 steam_module=None, lookup_module=None):
        self.vault = vault_module or vault
        self.find = find_module
        self.dlsite = dlsite_module
        self.steam = steam_module
        self.lookup = lookup_module
        self._lock = threading.RLock()
        self._bulk_overwrite_approved = set()

    @staticmethod
    def _job_key(job_id):
        return job_id or "direct"

    def _journal_path(self):
        return self.vault.BASE / "ai-undo.private.json"

    @staticmethod
    def _validate_journal(data):
        if not isinstance(data, dict) or set(data) != {"version", "jobs"} \
                or data.get("version") != 1 or not isinstance(data.get("jobs"), dict):
            raise ValueError("invalid journal header")
        for job_id, operations in data["jobs"].items():
            if not isinstance(job_id, str) or not job_id or not isinstance(operations, list):
                raise ValueError("invalid journal job")
            for op in operations:
                if not isinstance(op, dict) or not isinstance(op.get("token"), str) \
                        or type(op.get("undone")) is not bool \
                        or ("overwrote" in op and type(op.get("overwrote")) is not bool):
                    raise ValueError("invalid journal operation")
                kind = op.get("kind")
                if kind in ("card_create", "card_edit"):
                    valid = isinstance(op.get("id"), str) and isinstance(op.get("after"), str)
                elif kind == "studio":
                    valid = isinstance(op.get("id"), str) and isinstance(op.get("before"), dict) \
                            and isinstance(op.get("after_revision"), str)
                elif kind == "group":
                    valid = op.get("action") in ("create", "rename", "set_color", "add_game", "remove_game") \
                            and isinstance(op.get("id"), str) and isinstance(op.get("after"), dict) \
                            and (op.get("before") is None or isinstance(op.get("before"), dict))
                else:
                    valid = False
                if not valid:
                    raise ValueError("invalid journal operation")
        return data

    def _load_journal(self):
        with _journal_lock:
            path = self._journal_path()
            if not path.exists():
                return {"version": 1, "jobs": {}}
            try:
                data = self.vault.read(path)
                return self._validate_journal(data)
            except Exception:
                # Never replace a damaged or unknown journal with an empty one.
                raise ValueError("AI 撤销日志损坏或格式未知；为避免丢失记录，未执行写入") from None

    def _save_journal(self, data):
        with _journal_lock:
            self._validate_journal(data)
            self.vault.write(self._journal_path(), data)

    def _operations(self, job_id):
        return self._load_journal()["jobs"].get(self._job_key(job_id), [])

    def _record(self, job_id, operation):
        with _journal_lock:
            data = self._load_journal()
            operation = dict(operation, token=uuid.uuid4().hex, undone=False)
            data["jobs"].setdefault(self._job_key(job_id), []).append(operation)
            self._save_journal(data)
            return operation

    def _set_undone(self, job_id, token):
        with _journal_lock:
            data = self._load_journal()
            operations = data["jobs"].get(self._job_key(job_id), [])
            operation = next((op for op in operations if op["token"] == token), None)
            if operation is None:
                raise ValueError("AI 撤销日志缺少刚执行的操作，请检查并发写入")
            if not operation["undone"]:
                operation["undone"] = True
                self._save_journal(data)

    def _load(self, attr, filename):
        module = getattr(self, attr)
        if module is not None:
            return module
        candidates = [Path(self.vault.BASE) / "tools",
                      Path(__file__).resolve().parent / "tools",
                      Path(sys.executable).resolve().parent / "tools"]
        tools = next((p for p in candidates if (p / filename).is_file()), candidates[1])
        if str(tools) not in sys.path:
            sys.path.insert(0, str(tools))
        name = "assistant_" + attr + "_" + uuid.uuid4().hex
        spec = importlib.util.spec_from_file_location(name, tools / filename)
        module = importlib.util.module_from_spec(spec)
        sys.modules[name] = module
        spec.loader.exec_module(module)
        setattr(self, attr, module)
        return module

    @staticmethod
    def _undo_info(job_id):
        return {"method": "undo", "job_id": job_id, "scope": "job"}

    def _find_game(self, args):
        find = self._load("find", "find.py")
        lookup = self._load("lookup", "lookup.py")
        return vault.research.find_game(find, lookup, **args)

    @staticmethod
    def _nonempty(value):
        if value is None:
            return False
        if isinstance(value, (str, list, dict)):
            return bool(value)
        return True

    def _overwrite_fields(self, card, patch, cover):
        """Return actual non-empty values replaced by this single-card edit."""
        fields = []
        for key, value in patch.items():
            old = card.get(key)
            if key == "_assets" and isinstance(value, dict):
                assets = card.get("assets") or {}
                if value.get("cover") and self._nonempty(assets.get("cover")):
                    fields.append("assets.cover")
                if value.get("shots") and self._nonempty(assets.get("shots")):
                    fields.append("assets.shots")
            elif key == "links" and isinstance(value, dict) and isinstance(old, dict):
                for label, new in value.items():
                    if self._nonempty(old.get(label)) and new != old.get(label):
                        fields.append("links." + str(label)[:64])
            elif key in (catalog.LISTS | catalog.ROWS) and isinstance(value, dict):
                removed = value.get("remove") or []
                if isinstance(old, list) and isinstance(removed, list) \
                        and any(item in old for item in removed):
                    fields.append(key)
            elif self._nonempty(old) and value != old:
                fields.append(key)
        if cover and self._nonempty((card.get("assets") or {}).get("cover")):
            fields.append("assets.cover")
        return sorted(set(fields))

    def _overwritten_ids(self, job_id):
        return list(dict.fromkeys(op["id"] for op in self._operations(job_id)
                                  if op["kind"] == "card_edit" and op.get("overwrote")
                                  and not op["undone"]))

    def _card(self, args, job_id, allow_batch=False):
        action = args["action"]
        if action not in ("create", "edit", "undo"):
            raise ValueError("AI 工具禁止归档、恢复或删除")
        cid = args.get("id", "")
        patch = args.get("patch") or {}
        if not isinstance(patch, dict) or set(patch) - catalog.EDITABLE - {"_assets"}:
            raise ValueError("名片字段不受允许；本地路径和锁定字段不可写")
        if action == "create" and cid:
            raise ValueError("新建名片自动分配 ID")
        if action in ("edit", "undo") and (not cid or cid not in self.vault.card_ids()):
            raise ValueError("请提供准确的单张名片 ID")
        if action == "undo" and (patch or args.get("cover")):
            raise ValueError("撤销不能附带修改")
        if action == "create" and not patch.get("title_cn"):
            raise ValueError("新建名片需要 patch.title_cn")
        if action == "undo":
            latest = next((op for op in reversed(self._operations(job_id))
                           if op["kind"] in ("card_create", "card_edit") and op["id"] == cid
                           and not op["undone"]), None)
            if args.get("dry_run"):
                action = "archive" if latest and latest["kind"]=="card_create" else "undo"
                return self.vault.edit_card(action, cid, expected=args.get("expected"), dry_run=True)
            if latest is not None and latest["kind"] == "card_create":
                current = self.vault.load_card(cid)
                if catalog.revision(current) != latest["after"]:
                    raise ValueError("新建名片之后已有修改，请先逐步撤销")
                result = self.vault.edit_card("archive", cid, expected=latest["after"])
                self._set_undone(job_id, latest["token"])
                return dict(result, archived=True, undo_of=latest["token"],
                            note="仅撤销本任务新建/导入的名片：已归档，未删除文件")
            result = self.vault.edit_card("undo", cid, expected=args.get("expected"))
            if latest is not None:
                self._set_undone(job_id, latest["token"])
            return result
        dry_run = args.get("dry_run", False)
        overwrites = self._overwrite_fields(self.vault.load_card(cid), patch, args.get("cover")) \
            if action == "edit" else []
        if overwrites and not dry_run:
            previous = self._overwritten_ids(job_id)
            key = self._job_key(job_id)
            approved = allow_batch or key in self._bulk_overwrite_approved
            if previous and cid not in previous and not approved:
                ids = previous + [cid]
                raise ConfirmationRequired("批量覆盖多张名片的已有资料需要用户确认", {
                    "operation": "bulk_overwrite", "ids": ids, "count": len(ids),
                    "fields": overwrites,
                })
            if allow_batch:
                # Approval belongs only to bulk overwrite, not to an earlier import approval.
                self._bulk_overwrite_approved.add(key)
        result = self.vault.edit_card(
            action, cid, patch, expected=args.get("expected"),
            dry_run=dry_run, cover=args.get("cover"))
        if result.get("changed"):
            kind = "card_create" if action == "create" else "card_edit"
            operation = {"kind": kind, "id": result["id"],
                         "before": result.get("revision"), "after": result["revision"]}
            if action == "edit":
                operation["overwrote"] = bool(overwrites)
            self._record(job_id, operation)
            result["undo"] = self._undo_info(job_id)
            if overwrites:
                result["overwrote_fields"] = overwrites
            if action == "create":
                result["undo_note"] = "任务撤销会先回退后续编辑，再归档这张新卡；不会删除游戏或图片文件"
        return result

    def _undo_group_operation(self, op):
        current = next((g for g in self.vault.groups() if g["id"] == op["id"]), None)
        comparable = lambda row: {k: v for k, v in (row or {}).items() if k != "updated"}
        if comparable(current) != comparable(op["after"]):
            raise ValueError("撤销失败：分组已有其他变化")
        action = op["action"]
        if action == "create":
            if current["ids"]:
                raise ValueError("撤销失败：新建分组已有成员")
            self.vault.change("delete", id=op["id"])
            return {"deleted_empty_group": op["id"]}
        if action == "rename":
            return self.vault.change("rename", id=op["id"], name=op["before"]["name"])
        if action == "set_color":
            return self.vault.change("set_color", id=op["id"], color=op["before"]["color"])
        if action == "add_game":
            return self.vault.change("remove_game", id=op["id"], card_id=op["card_id"])
        if action == "remove_game":
            return self.vault.change("add_game", id=op["id"], card_id=op["card_id"])
        raise ValueError("未知分组撤销操作")

    def _group(self, args, job_id):
        action = args["action"]
        allowed = {"list", "create", "rename", "set_color", "add_game", "remove_game", "undo"}
        if action not in allowed:
            raise ValueError("AI 工具禁止删除分组")
        for key, value in args.items():
            if not isinstance(value, str):
                raise ValueError("分组参数必须是文本")
        if action in ("create", "rename") and not args.get("name", "").strip():
            raise ValueError("需要组名")
        if action in ("rename", "set_color", "add_game", "remove_game", "undo") and not args.get("id"):
            raise ValueError("需要分组 ID 或名称")
        if action == "set_color" and not args.get("color"):
            raise ValueError("需要分组颜色")
        if action in ("add_game", "remove_game") and not args.get("card_id"):
            raise ValueError("需要名片 ID")
        if action == "undo":
            if set(args) - {"action", "id"}:
                raise ValueError("分组撤销只接受 action 和 id")
            target = next((g for g in self.vault.groups()
                           if args["id"] in (g.get("id"), g.get("name"))), None)
            latest = next((op for op in reversed(self._operations(job_id))
                           if target and op["kind"] == "group" and op["id"] == target["id"]
                           and not op["undone"]), None)
            if latest is None:
                raise ValueError("找不到该分组可撤销的 AI 修改")
            result = self._undo_group_operation(latest)
            self._set_undone(job_id, latest["token"])
            return {"result": result, "undo_of": latest["token"]}
        before = copy.deepcopy(self.vault.groups())
        kw = {k: v for k, v in args.items() if k != "action"}
        if action in ("add_game", "remove_game"):
            kw["card_id"] = self.vault.resolve_id(kw["card_id"])
        rows = self.vault.change(action, **kw)
        if action == "list":
            return rows
        target_name = args.get("name") if action == "create" else args.get("id")
        old = next((g for g in before if target_name in (g.get("id"), g.get("name"))), None)
        new = next((g for g in rows if (old and g.get("id") == old.get("id")) or
                    (action == "create" and g.get("name") == args.get("name"))), None)
        if new is None:
            raise ValueError("分组结果无效")
        if action == "create":
            changed = True
        elif action == "rename":
            changed = old["name"] != new["name"]
        elif action == "set_color":
            changed = old["color"] != new["color"]
        elif action == "add_game":
            changed = kw["card_id"] not in old["ids"]
        else:
            changed = kw["card_id"] in old["ids"]
        if changed:
            self._record(job_id, {"kind": "group", "action": action,
                                  "id": new["id"], "before": old, "after": copy.deepcopy(new),
                                  "card_id": kw.get("card_id")})
        return {"groups": rows, "changed": changed, "undo": self._undo_info(job_id) if changed else None}

    def _studio(self, args, job_id):
        if args.get("undo") is not None:
            if args.get("undo") is not True or set(args) - {"id", "expected", "undo"} \
                    or not args.get("id") or not args.get("expected"):
                raise ValueError("厂商撤销只接受 undo=true、id 和 expected revision")
            latest = next((op for op in reversed(self._operations(job_id))
                           if op["kind"] == "studio" and op["id"] == args["id"]
                           and not op["undone"]), None)
            if latest is None:
                raise ValueError("找不到该厂商可撤销的 AI 修改")
            if args["expected"] != latest["after_revision"]:
                raise ValueError("厂商 revision 已变化或不是最近修改，未执行撤销")
            result = self.vault.studio_profile(id=args["id"], expected=args["expected"],
                                               patch=latest["before"])
            self._set_undone(job_id, latest["token"])
            return dict(result, undo_of=latest["token"])
        if args.get("patch") is not None:
            if not args.get("id") or not args.get("expected"):
                raise ValueError("厂商修改需要 id 和 expected revision")
            if set(args["patch"]) - {"desc", "homepage", "links"}:
                raise ValueError("AI 只允许修改厂商 desc/homepage/links")
            before = self.vault.studio_profile(id=args["id"])
            result = self.vault.studio_profile(id=args["id"], expected=args["expected"], patch=args["patch"])
            if any(before.get(k) != result.get(k) for k in args["patch"]):
                self._record(job_id, {"kind": "studio", "id": args["id"],
                                      "before": {k: before.get(k) for k in args["patch"]},
                                      "after_revision": result["revision"]})
                result["undo"] = self._undo_info(job_id)
            return result
        if set(args) - {"id"}:
            raise ValueError("读取厂商时不接受 expected、undo 或空 patch 以外的写入参数")
        return self.vault.studio_profile(**args)

    def _import(self, args, job_id, allow_batch):
        path = args.get("path")
        paths = args.get("paths")
        if bool(path) == bool(paths):
            raise ValueError("path 与 paths 必须且只能提供一个")
        if paths is not None:
            if not paths or len(paths) > 50 or any(not isinstance(x, str) or not x.strip() for x in paths):
                raise ValueError("批量路径应为 1–50 个非空文本")
            if len(set(paths)) != len(paths):
                raise ValueError("批量路径不能重复")
            if len(paths) > 1 and not allow_batch:
                raise ConfirmationRequired("批量导入需要用户确认", {"count": len(paths), "paths": paths})
            if args.get("cover"):
                raise ValueError("批量导入不能共用一张封面")
        selected = paths or [path]
        patch = args.get("patch") or {}
        if not isinstance(patch, dict) or set(patch) - self.vault.IMPORT_FIELDS:
            raise ValueError("导入字段无效")
        created = []
        new_operations = []
        try:
            for item in selected:
                result = self.vault.import_game(item, root=args.get("root"), patch=patch,
                                                cover=args.get("cover") if path else None)
                revision = result.get("revision") or result["card"].get("revision") or catalog.revision(self.vault.load_card(result["id"]))
                result["revision"] = revision
                op = self._record(job_id, {"kind": "card_create", "id": result["id"],
                                           "before": None, "after": revision})
                new_operations.append(op)
                created.append(dict(result, undo=self._undo_info(job_id),
                                    undo_note="任务撤销会归档这张导入名片，不删除游戏或图片文件"))
        except Exception as exc:
            rollback_failed = False
            for op in reversed(new_operations):
                try:
                    self.vault.edit_card("archive", op["id"], expected=op["after"])
                    self._set_undone(job_id, op["token"])
                except Exception:
                    rollback_failed = True
            note = "；部分新建名片已归档回滚" if created else ""
            if rollback_failed:
                note += "；有回滚失败项，可通过任务撤销重试"
            raise ValueError("导入失败：" + str(exc)[:500] + note) from None
        return {"created": created, "count": len(created), "ids": [x["id"] for x in created],
                "root": args.get("root")}

    def dispatch(self, name, arguments=None, *, job_id="", allow_batch=False):
        """Execute one whitelisted call.  No arbitrary code, paths or shell entry point."""
        args = validate_arguments(name, arguments)
        with self._lock:
            needs_journal = name in ("vault_card", "import_confirm") \
                or (name == "vault_group" and args.get("action") != "list") \
                or (name == "vault_studio" and (args.get("patch") is not None or args.get("undo")))
            if needs_journal:
                # Fail before any data write if the undo journal is damaged or unknown.
                self._load_journal()
            if name == "find_game":
                return self._find_game(args)
            if name == "dlsite_probe":
                if not re.fullmatch(r"(?i)(RJ|VJ)\d+", args["rj"]):
                    raise ValueError("DLsite ID 格式无效")
                return self._load("dlsite", "dlsite_probe.py").probe(args["rj"])
            if name == "steam_probe":
                if not re.fullmatch(r"\d+", args["appid"]):
                    raise ValueError("Steam appid 格式无效")
                return self._load("steam", "steam_probe.py").probe(args["appid"])
            if name == "vault_query":
                return vault.research.query(self.vault.all_cards(), **args)
            if name == "vault_list":
                cards = self.vault.all_cards()
                if args.get("status"):
                    cards = [c for c in cards if c.get("status") == args["status"]]
                return [{"id": c["id"], "title_cn": c.get("title_cn"),
                         "status": c.get("status"), "revision": catalog.revision(c)} for c in cards]
            if name == "vault_get":
                cid = self.vault.resolve_id(args["id"])
                card = self.vault.load_card(cid)
                if not card:
                    raise ValueError("找不到名片")
                return dict(card, revision=catalog.revision(card))
            if name == "vault_missing":
                return self.vault.missing_report()
            if name == "vault_validate":
                return self.vault.validate_report()
            if name == "vault_identify":
                return {"id": args["id"], "report": _capture(
                    self.vault.cmd_identify, argparse.Namespace(id=args["id"]))}
            if name == "vault_stats":
                rows = self.vault.all_cards()
                by_status = {}
                for card in rows:
                    key = card.get("status", "?")
                    by_status[key] = by_status.get(key, 0) + 1
                return {"total": len(rows), "by_status": by_status}
            if name == "vault_doctor":
                return self.vault.doctor_report()
            if name == "vault_export":
                log = _capture(self.vault.cmd_export, None)
                meta = self.vault.read(self.vault.BASE / "ui/meta.json")
                return {"ok": True, "counts": meta.get("counts", {}), "log": log}
            if name == "vault_card":
                return self._card(args, job_id, allow_batch)
            if name == "vault_group":
                return self._group(args, job_id)
            if name == "vault_studio":
                return self._studio(args, job_id)
            if name == "card_alias_resolve":
                cid = self.vault.resolve_id(args["id"])
                if cid not in self.vault.card_ids():
                    raise ValueError("未匹配唯一名片")
                return cid
            if name == "import_scan":
                return self.vault.import_candidates(args["folder"])
            if name == "import_probe":
                return self.vault.probe_import_path(args["path"])
            if name == "import_confirm":
                return self._import(args, job_id, allow_batch)
            raise ValueError("工具未启用")

    def undo(self, job_id):
        """Undo this job only, newest first; no general archive/delete tool is exposed."""
        with self._lock:
            results = []
            operations = self._operations(job_id)
            for op in reversed(operations):
                if op["undone"]:
                    continue
                kind = op["kind"]
                if kind == "card_edit":
                    result = self.vault.edit_card("undo", op["id"], expected=op["after"])
                elif kind == "card_create":
                    card = self.vault.load_card(op["id"])
                    if not card or catalog.revision(card) != op["after"]:
                        raise ValueError("撤销失败：新建名片已有未撤销修改")
                    result = self.vault.edit_card("archive", op["id"], expected=op["after"])
                elif kind == "studio":
                    result = self.vault.studio_profile(id=op["id"], expected=op["after_revision"],
                                                       patch=op["before"])
                elif kind == "group":
                    result = self._undo_group_operation(op)
                else:
                    raise ValueError("未知撤销操作")
                self._set_undone(job_id, op["token"])
                results.append({"token": op["token"], "kind": kind, "result": result})
            return {"job_id": job_id, "undone": len(results), "results": results}


def dispatch(name, arguments=None, **kwargs):
    """Convenience entry point for bridges; Agent uses one persistent dispatcher."""
    return dispatcher.dispatch(name, arguments, **kwargs)


dispatcher = CapabilityDispatcher()

# -*- coding: utf-8 -*-
"""Fixed JSON bridge for DSH plugins; not a Python or shell entry point.

Usage:
  python assistant_bridge.py '{"tool":"vault_missing","arguments":{}}'
  echo {"tool":"vault_stats","arguments":{}} | python assistant_bridge.py
"""
import contextlib
import io
import json
import sys

import ai_capabilities


MAX_INPUT_CHARS = ai_capabilities.MAX_ARGUMENT_CHARS + 2048


def main(raw=None):
    try:
        if raw is None:
            raw = sys.argv[1] if len(sys.argv) > 1 else sys.stdin.read(MAX_INPUT_CHARS + 1)
        if len(sys.argv) > 2 or not isinstance(raw, str) or len(raw) > MAX_INPUT_CHARS:
            raise ValueError("请提供一个固定 JSON 请求")
        request = json.loads(raw)
        if not isinstance(request, dict) or set(request) - {"tool", "arguments"}:
            raise ValueError("请求只能包含 tool 和 arguments")
        if not isinstance(request.get("tool"), str):
            raise ValueError("tool 必须是文本")
        # Vault export/import may print progress; stdout belongs exclusively to JSON.
        with contextlib.redirect_stdout(io.StringIO()):
            result = ai_capabilities.dispatch(request["tool"], request.get("arguments") or {},
                                              job_id="bridge")
        response = {"ok": True, "result": result}
    except ai_capabilities.ConfirmationRequired as exc:
        response = {"ok": False, "needs_confirmation": True,
                    "error": str(exc)[:1000] + "；DSH 桥接没有批准通道，请在本地 Agent 中确认",
                    "details": exc.details}
    except Exception as exc:
        # No traceback, request echo, environment dump, or arbitrary code execution.
        response = {"ok": False, "error": str(exc)[:1000]}
    sys.stdout.write(json.dumps(response, ensure_ascii=False, default=str) + "\n")
    return 0 if response["ok"] else 1


if __name__ == "__main__":
    try:
        sys.stdin.reconfigure(encoding="utf-8")
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    raise SystemExit(main())

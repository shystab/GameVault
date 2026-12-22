# -*- coding: utf-8 -*-
"""Shared proxy helper for the online tools.

Order of preference:
1. GAMEVAULT_PROXY (explicit URL) / GAMEVAULT_NO_PROXY=1 (disable detection)
2. Standard HTTP(S)_PROXY / ALL_PROXY environment variables (requests handles them when proxies=None)
3. A local Clash-style proxy on 127.0.0.1:7890, if the port is open
"""
import os
import socket

LOCAL = 'http://127.0.0.1:7890'


def proxies():
    if os.environ.get('GAMEVAULT_NO_PROXY'):
        return None
    custom = os.environ.get('GAMEVAULT_PROXY')
    if custom:
        return {'http': custom, 'https': custom}
    for key in ('HTTPS_PROXY', 'https_proxy', 'HTTP_PROXY', 'http_proxy', 'ALL_PROXY', 'all_proxy'):
        if os.environ.get(key):
            return None
    try:
        with socket.create_connection(('127.0.0.1', 7890), timeout=0.25):
            return {'http': LOCAL, 'https': LOCAL}
    except OSError:
        return None


def proxy_note():
    """Short human/AI readable description of the proxy route in use."""
    if os.environ.get('GAMEVAULT_NO_PROXY'):
        return 'direct (GAMEVAULT_NO_PROXY)'
    if os.environ.get('GAMEVAULT_PROXY'):
        return 'GAMEVAULT_PROXY=' + os.environ['GAMEVAULT_PROXY']
    for key in ('HTTPS_PROXY', 'https_proxy', 'HTTP_PROXY', 'http_proxy', 'ALL_PROXY', 'all_proxy'):
        if os.environ.get(key):
            return 'env ' + key
    try:
        with socket.create_connection(('127.0.0.1', 7890), timeout=0.25):
            return 'local ' + LOCAL
    except OSError:
        return 'direct'

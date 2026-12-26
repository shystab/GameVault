# -*- coding: utf-8 -*-
"""Small web search/fetch helpers used only by the embedded GameVault assistant.

The DSH plugin and MCP server deliberately do not expose these helpers; host
agents already bring their own browsing tools.
"""
import html
import ipaddress
import json
import os
import re
import socket
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, unquote, urljoin, urlsplit

import requests

import vault

BING_URL = "https://cn.bing.com/search"
DUCK_URL = "https://html.duckduckgo.com/html/"
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126.0 Safari/537.36")
MAX_BYTES = 2 * 1024 * 1024


class FetchError(RuntimeError):
    pass


def _net_proxies():
    try:
        base = Path(vault.BASE) / "tools"
        if not (base / "net.py").is_file():
            base = Path(__file__).resolve().parent / "tools"
        if str(base) not in sys.path:
            sys.path.insert(0, str(base))
        import net
        return net.proxies()
    except Exception:
        return None


def _get(url, **kwargs):
    """Direct first, then the configured/local proxy as fallback."""
    session = requests.Session()
    session.headers.update({"User-Agent": UA, "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.6"})
    session.trust_env = True
    try:
        response = session.get(url, timeout=kwargs.pop("timeout", 18), **kwargs)
        return response, session
    except requests.RequestException:
        proxy = _net_proxies()
        if not proxy:
            session.close()
            raise
        session.close()
        session = requests.Session()
        session.headers.update({"User-Agent": UA, "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.6"})
        session.trust_env = False
        response = session.get(url, timeout=kwargs.pop("timeout", 18), proxies=proxy, **kwargs)
        return response, session


def _clean_text(value):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", value or ""))).strip()


def _decode_url(href):
    href = html.unescape(href or "").strip()
    if href.startswith("/"):
        href = "https://cn.bing.com" + href
    parsed = urlsplit(href)
    if parsed.hostname and parsed.hostname.endswith("bing.com") and parsed.path.startswith("/ck/"):
        raw = parse_qs(parsed.query).get("u", [""])[0]
        if raw.startswith("a1"):
            import base64
            try:
                data = raw[2:]
                return base64.urlsafe_b64decode(data + "=" * (-len(data) % 4)).decode("utf-8", "replace")
            except Exception:
                pass
        if raw:
            return unquote(raw)
    return href


def parse_bing(text, limit=5):
    results = []
    for block in re.findall(r'<li class="b_algo".*?</li>', text or "", re.S):
        match = re.search(r'<h2[^>]*>.*?<a[^>]+href="([^"]+)"[^>]*>(.*?)</a>', block, re.S)
        if not match:
            continue
        url = _decode_url(match.group(1))
        title = _clean_text(match.group(2))
        if not title or not url.startswith(("http://", "https://")):
            continue
        para = re.search(r"<p[^>]*>(.*?)</p>", block, re.S)
        snippet = _clean_text(para.group(1)) if para else ""
        if not any(x["url"] == url for x in results):
            results.append({"title": title[:160], "url": url[:500], "snippet": snippet[:300]})
        if len(results) >= limit:
            break
    return results


def parse_duck(text, limit=5):
    results = []
    blocks = re.findall(r'<div class="result[^"]*".*?</div>\s*</div>', text or "", re.S)
    if not blocks:
        blocks = re.findall(r'<a[^>]+class="result__a".*?</a>.*?(?:<a[^>]+class="result__snippet".*?</a>)?', text or "", re.S)
    for block in blocks:
        link = re.search(r'<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>(.*?)</a>', block, re.S)
        if not link:
            continue
        url = _decode_url(link.group(1))
        title = _clean_text(link.group(2))
        snippet = ""
        sn = re.search(r'class="result__snippet"[^>]*>(.*?)</a>', block, re.S)
        if sn:
            snippet = _clean_text(sn.group(1))
        if title and url.startswith(("http://", "https://")) and not any(x["url"] == url for x in results):
            results.append({"title": title[:160], "url": url[:500], "snippet": snippet[:300]})
        if len(results) >= limit:
            break
    return results


def search(query, limit=5):
    if not isinstance(query, str) or not query.strip() or len(query) > 300:
        raise ValueError("搜索词不能为空或过长")
    if type(limit) is not int:
        limit = 5
    limit = max(1, min(8, limit))
    errors = []
    attempts = [(os.environ.get("GAMEVAULT_BING_URL") or BING_URL, {"q": query}, parse_bing),
                (DUCK_URL, {"q": query}, parse_duck)]
    for url, params, parser in attempts:
        try:
            response, session = _get(url, params=params, timeout=18)
            try:
                text = response.content.decode("utf-8", "replace")
            finally:
                session.close()
            if response.status_code != 200:
                errors.append("HTTP " + str(response.status_code))
                continue
            rows = parser(text, limit)
            if rows:
                return rows
            errors.append("无结果")
        except Exception as exc:
            errors.append(type(exc).__name__)
    raise FetchError("网页搜索失败（" + "，".join(errors) + "）；可以检查网络或稍后重试")


class _PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = ""
        self.meta = {}
        self.links = []
        self.anchor = None
        self.images = []
        self.text = []
        self._skip = 0
        self._in_title = False
        self._title_parts = []

    def handle_starttag(self, tag, attrs):
        attrs = {k.lower(): (v or "") for k, v in attrs}
        tag = tag.lower()
        if tag in ("script", "style", "noscript", "svg", "template"):
            self._skip += 1
        elif tag == "title":
            self._in_title = True
        elif tag == "meta":
            key = (attrs.get("property") or attrs.get("name") or attrs.get("itemprop") or "").lower()
            content = attrs.get("content", "").strip()
            if key and content:
                self.meta.setdefault(key, content)
        elif tag == "a" and not self._skip:
            self.anchor = (attrs.get("href", "").strip(), [])
        elif tag == "link":
            rel = attrs.get("rel", "").lower()
            href = attrs.get("href", "").strip()
            if rel == "canonical" and href:
                self.links.append((href, "canonical"))
            if "image_src" in rel and href:
                self.images.append(href)
        elif tag == "img":
            src = attrs.get("src") or attrs.get("data-src") or attrs.get("data-original") or ""
            if src:
                self.images.append(src.strip())

    def handle_endtag(self, tag):
        tag = tag.lower()
        if tag in ("script", "style", "noscript", "svg", "template") and self._skip:
            self._skip -= 1
        elif tag == "a" and self.anchor:
            href, parts = self.anchor
            if href and not href.startswith("#"):
                self.links.append((href, _clean_text(" ".join(parts))[:90]))
            self.anchor = None
        elif tag == "title":
            self._in_title = False

    def handle_data(self, data):
        if self._in_title:
            self._title_parts.append(data)
        elif not self._skip:
            self.text.append(data)
            if self.anchor:
                self.anchor[1].append(data)

    def finish(self):
        self.title = _clean_text("".join(self._title_parts))
        text = "\n".join(line.strip() for line in " ".join(self.text).splitlines() if line.strip())
        return _clean_text(text)


def _check_public_url(url):
    if not isinstance(url, str) or len(url) > 2048:
        raise ValueError("网址无效")
    parsed = urlsplit(url.strip())
    allow_local = os.environ.get("GAMEVAULT_WEB_ALLOW_LOCAL") == "1"
    if parsed.scheme not in ("http", "https") or not parsed.hostname or parsed.username or parsed.password:
        raise ValueError("只允许 http/https 公网网址")
    host = parsed.hostname.lower()
    if host in ("localhost",) or host.endswith(".local"):
        if not allow_local:
            raise ValueError("不能读取本机或内网地址")
    try:
        infos = socket.getaddrinfo(host, parsed.port or (443 if parsed.scheme == "https" else 80), type=socket.SOCK_STREAM)
    except OSError:
        raise ValueError("网址无法解析: " + host[:80])
    for info in infos:
        ip = ipaddress.ip_address(info[4][0])
        if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_multicast or ip.is_reserved or ip.is_unspecified:
            if allow_local and ip.is_loopback:
                continue
            raise ValueError("不能读取本机或内网地址")
    return parsed.geturl()


def _extract(text, links, base, limit, keyword):
    needle = keyword.casefold()
    seen, rows = set(), []
    for raw, label in links:
        try:
            url = urljoin(base, raw).split("#")[0]
            target = urlsplit(url)
            if target.scheme not in ("http", "https") or not target.hostname or target.username or target.password:
                continue
        except ValueError:
            continue
        if len(url) > 600 or url in seen or url == base:
            continue
        seen.add(url)
        rows.append({"title": label, "url": url})
    if needle:
        rows.sort(key=lambda r: needle not in (r["title"] + r["url"]).casefold())
    result = {"links": rows[:12], "text": text[:limit], "truncated": len(text) > limit}
    if not text.strip():
        result["notice"] = "没有静态正文。可核对元数据或搜索该站的新闻、商店页，不能据此认定游戏不存在。"
    if needle:
        matches = []
        end = 0
        for match in re.finditer(re.escape(keyword), text, re.I):
            if match.start() < end:
                continue
            end = match.end() + 180
            matches.append(text[max(0, match.start()-120):end])
            if len(matches) == 8:
                break
        result["match_count_shown"] = len(matches)
        if matches:
            result["text"] = " … ".join(matches)[:limit]
    return result


def fetch(url, max_chars=4000, keyword=""):
    if not isinstance(keyword, str) or len(keyword) > 100:
        raise ValueError("页内关键词须为不超过100字的文本")
    keyword = keyword.strip()
    url = _check_public_url(url)
    if type(max_chars) is not int:
        max_chars = 4000
    max_chars = max(500, min(8000, max_chars))
    try:
        current = url
        for _ in range(6):
            response, session = _get(current, timeout=20, stream=True, allow_redirects=False)
            if not response.is_redirect:
                break
            response.close()
            session.close()
            current = _check_public_url(urljoin(current, response.headers["Location"]))
        else:
            raise FetchError("网页重定向过多")
    except Exception as exc:
        raise FetchError("读取网页失败: " + str(exc)[:160]) from None
    try:
        response.raise_for_status()
        ctype = (response.headers.get("Content-Type") or "").split(";")[0].strip().lower()
        if ctype and not (ctype.startswith("text/") or ctype in ("application/xhtml+xml", "application/json", "application/xml")):
            raise FetchError("网页不是可读取的文本内容: " + ctype[:60])
        if response.encoding is None or response.encoding.lower() in ("iso-8859-1", "ascii"):
            raw = bytearray()
            for chunk in response.iter_content(65536):
                raw.extend(chunk)
                if len(raw) > MAX_BYTES:
                    break
            data = bytes(raw[:MAX_BYTES])
            try:
                text = data.decode("utf-8")
            except UnicodeDecodeError:
                text = data.decode("gb18030", "replace")
        else:
            chunks = []
            size = 0
            for chunk in response.iter_content(65536):
                chunks.append(chunk); size += len(chunk)
                if size > MAX_BYTES:
                    break
            text = b"".join(chunks)[:MAX_BYTES].decode(response.encoding or "utf-8", "replace")
        final_url = response.url
    finally:
        session.close()
    if "html" not in ctype and "xml" not in ctype and ctype != "":
        return {"url": url, "final_url": final_url, "title": "", "description": "",
                "site_name": "", "image": "", "images": [], **_extract(text, [], final_url, max_chars, keyword)}
    parser = _PageParser()
    try:
        parser.feed(text)
    except Exception:
        pass
    visible = parser.finish()
    meta = parser.meta
    description = meta.get("og:description") or meta.get("description") or meta.get("twitter:description") or ""
    title = meta.get("og:title") or parser.title or meta.get("twitter:title") or ""
    image_raw = meta.get("og:image") or meta.get("twitter:image") or (parser.images[0] if parser.images else "")
    image = urljoin(final_url, image_raw) if image_raw else ""
    images = []
    for raw in ([image] if image else []) + parser.images:
        if not raw:
            continue
        absolute = urljoin(final_url, raw)
        if absolute.startswith(("http://", "https://")) and absolute not in images:
            images.append(absolute[:600])
        if len(images) >= 8:
            break
    return {"url": url, "final_url": final_url, "title": _clean_text(title)[:200],
            "description": _clean_text(description)[:500], "site_name": meta.get("og:site_name", "")[:100],
            "image": image[:600], "images": images, **_extract(visible, parser.links, final_url, max_chars, keyword)}


def format_results(rows):
    return json.dumps({"results": rows}, ensure_ascii=False)


def format_page(page):
    return json.dumps(page, ensure_ascii=False)

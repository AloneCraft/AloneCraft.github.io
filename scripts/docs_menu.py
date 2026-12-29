"""全製品のページに、同じ形の左の目次を差し込む。

目次の項目の名前と順は、この 1 か所で決める。どの製品でも
  概要 → 図で分かる → しくみを見る → 使い方 → API リファレンス → 仕様・設計 → 性能・体験 → ダウンロード → GitHub
の順にそろえる。章の中身は、組み立てた結果(DocFX の toc.json と、各ページの見出し)から取る。
"""
import html
import json
import posixpath
import re
from urllib.parse import unquote, urlsplit

GITHUB = "https://github.com/AloneCraft/"

ICONS = {
    "home": '<path d="M4 11l8-7 8 7M6 10v10h12V10"/>',
    "picture": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 6"/>',
    "gear": '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    "book": '<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM17 7h2v13h-2"/>',
    "api": '<path d="M9 4C6 4 8 11 4 12c4 1 2 8 5 8M15 4c3 0 1 7 5 8-4 1-2 8-5 8"/>',
    "spec": '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
    "chart": '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',
    "play": '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
    "download": '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    "code": '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',
    "history": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
}


def icon(name):
    return f'<svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>'


def node(label, href=None, children=None, kind=None):
    return {"label": label, "href": href, "children": children or [], "icon": kind}


def toc(dist, base):
    """DocFX が出した目次(toc.json)を読む。base は /製品/章/ の形。"""
    path = dist / base.strip("/") / "toc.json"
    if not path.is_file():
        print(f"警告: 目次がないので、章を外します: {base}")
        return []

    def convert(items):
        result = []
        for item in items:
            href = item.get("href")
            if href and not href.startswith(("http:", "https:", "/")):
                href = posixpath.normpath(base + href)
            result.append(node(item["name"], href, convert(item.get("items", []))))
        return result

    return convert(json.loads(path.read_text(encoding="utf-8"))["items"])


def heading(path):
    text = path.read_text(encoding="utf-8")
    found = re.search(r"<h1[^>]*>(.*?)</h1>", text, re.DOTALL) or re.search(r"<title>(.*?)</title>", text, re.DOTALL)
    if not found:
        raise ValueError(f"見出しがありません: {path}")
    return html.unescape(re.sub(r"<[^>]+>", "", found[1])).strip()


def linked_pages(dist, base):
    """章の入口のページから、同じ章の中へのリンクを出てきた順に拾う。"""
    index = dist / base.strip("/") / "index.html"
    result, seen = [], set()
    if not index.is_file():
        return result
    for href in re.findall(r'<a\b[^>]*\bhref="([^"#?]+)', index.read_text(encoding="utf-8")):
        if "://" in href:
            continue
        target = posixpath.normpath(href if href.startswith("/") else base + href)
        if target.endswith("/index.html"):
            target = target[: -len("index.html")].rstrip("/")
        if not target.startswith(base) or target in seen or target.rstrip("/") + "/" == base:
            continue
        file = dist / unquote(target.strip("/"))
        if file.is_dir():
            file, target = file / "index.html", target + "/"
        if file.is_file():
            seen.add(target.rstrip("/"))
            result.append(node(heading(file), target))
    return result


def section(label, href, children, kind):
    """章。中のページがあれば開け閉めできる組にし、入口は先頭の項目にする。"""
    if not children:
        return node(label, href, kind=kind)
    # 組が 1 つだけなら、その中身を章の直下に置く(開ける回数を増やさない)。
    if len(children) == 1 and children[0]["children"] and not children[0]["href"]:
        children = children[0]["children"]
    return node(label, None, [node("一覧", href), *children] if href else children, kind)


def existing(dist, items):
    """行き先のない項目を外す。製品の側でページが消えても、切れたリンクを出さず、公開も止めない。"""
    result = []
    for item in items:
        had_children = bool(item["children"])
        item = {**item, "children": existing(dist, item["children"])}
        href = item["href"]
        if href and href.startswith("/"):
            file = dist / unquote(urlsplit(href).path.strip("/"))
            if not (file.is_file() or (file / "index.html").is_file()):
                # Omni の文書は別の組み立てで作る。ここで欠けるのは、製品の側の変化。
                print(f"警告: ページがないので、目次から外します: {href}")
                item["href"] = None
        if item["href"] or item["children"]:
            result.append(item)
        elif had_children:
            print(f"警告: 中身がないので、章を外します: {item['label']}")
    return result


def menus(dist):
    """製品ごとの (目次を付けるフォルダー, 製品名, 入口, 言語, 項目) を返す。"""
    apex, cxt, seamless = "/ApexPack/", "/ContextEncDec/", "/Seamless/"
    result = [
        ("ApexPack", "ApexPack", apex, "ja", [
            node("概要", apex, kind="home"),
            node("図で分かる", apex + "guide.html", kind="picture"),
            section("しくみを見る", apex + "how/index.html", linked_pages(dist, apex + "how/"), "gear"),
            node("使い方", apex + "index.html#quickstart", kind="book"),
            section("API リファレンス", apex + "api/index.html", toc(dist, apex + "api/"), "api"),
            node("保存形式", apex + "WireFormat.html", kind="spec"),
            node("性能比較", apex + "index.html#charts", kind="chart"),
            node("ブラウザー体験版", apex + "demo/index.html", kind="play"),
            node("最新版をダウンロード", GITHUB + "ApexPack/releases/latest", kind="download"),
            node("GitHub", GITHUB + "ApexPack", kind="code"),
        ]),
        ("ContextEncDec", "ContextEncDec", cxt, "ja", [
            node("概要", cxt, kind="home"),
            node("図で分かる", cxt + "guide.html", kind="picture"),
            section("しくみを見る", cxt + "how/index.html", linked_pages(dist, cxt + "how/"), "gear"),
            section("使い方", None, [node("やさしい説明書", cxt + "text/Guide.html"), node("使い方", cxt + "text/Usage.html")], "book"),
            section("API リファレンス", cxt + "api/index.html", toc(dist, cxt + "api/"), "api"),
            node("仕様書", cxt + "text/Specification.html", kind="spec"),
            node("GitHub", GITHUB + "ContextEncDec", kind="code"),
        ]),
        ("Seamless", "Seamless", seamless, "ja", [
            node("概要", seamless, kind="home"),
            node("図で分かる", seamless + "guide.html", kind="picture"),
            section("使い方", None, toc(dist, seamless + "guides/"), "book"),
            section("API リファレンス", seamless + "api/index.html", toc(dist, seamless + "api/"), "api"),
            section("設計", None, toc(dist, seamless + "architecture/"), "spec"),
            section("性能", None, toc(dist, seamless + "performance/"), "chart"),
            section("今後の方針", None, toc(dist, seamless + "vision/"), "history"),
            node("最新版をダウンロード", GITHUB + "Seamless/releases/latest", kind="download"),
            node("GitHub", GITHUB + "Seamless", kind="code"),
        ]),
    ]
    # 体験版の本体(/AIGameEngine/)は画面全体を使うので、目次は説明のページにだけ付ける。
    result.append(("AIGameEngine/docs", "AIGameEngine Studio", "/AIGameEngine/docs/", "ja", [
        node("図で分かる", "/AIGameEngine/docs/", kind="picture"),
        node("使い方", GITHUB + "AIGameEngine/blob/main/README.md", kind="book"),
        node("ブラウザーで起動", "/AIGameEngine/", kind="play"),
        node("GitHub", GITHUB + "AIGameEngine", kind="code"),
    ]))
    for lang, root, docs in (("ja", "/Omni/", "/ja/omni/docs/"), ("en", "/en/omni/", "/en/omni/docs/")):
        ja = lang == "ja"
        result.append((root.strip("/"), "Omni", root, lang, [
            node("概要" if ja else "Overview", root, kind="home"),
            node("図で分かる" if ja else "In pictures", root + "guide/", kind="picture"),
            section("しくみを見る" if ja else "How it works", root + "how/", linked_pages(dist, root + "how/"), "gear"),
            node("使い方" if ja else "Guides", docs, kind="book"),
            node("API リファレンス" if ja else "API reference", docs + "api/", kind="api"),
            node("開発の経緯" if ja else "Story", root + "story/", kind="history"),
            node("最新版をダウンロード" if ja else "Download", GITHUB + "Omni/releases/latest", kind="download"),
            node("GitHub", GITHUB + "Omni", kind="code"),
        ]))
    return result


def normal(path):
    path = unquote(path)
    return path[: -len("index.html")] if path.endswith("/index.html") else path


def contains(item, current):
    href = item["href"]
    if href and not urlsplit(href).fragment and normal(href) == current:
        return True
    return any(contains(child, current) for child in item["children"])


def first_page(item):
    """章の入口。自分にリンクが無いときは、中の最初のページ。"""
    if item["href"]:
        return item["href"]
    return next((href for href in map(first_page, item["children"]) if href), None)


def render_items(items, current):
    """目次の中身。中のページは、今いる章だけ書く(全部書くと、1 ページが何倍にも大きくなる)。"""
    out = []
    for item in items:
        label = html.escape(item["label"])
        mark = icon(item["icon"]) if item["icon"] else ""
        open_here = bool(item["children"]) and contains(item, current)
        href = item["href"] if open_here else first_page(item)
        here = bool(href) and not urlsplit(href).fragment and normal(href) == current
        attr = ' aria-current="page"' if here else ""
        if item["children"] and not open_here:
            attr += ' class="ac-more"'
        link = f'<a href="{html.escape(href)}"{attr}>{mark}<span>{label}</span></a>' if href else f'<span class="ac-group">{mark}<span>{label}</span></span>'
        if not open_here:
            out.append(f"<li>{link}</li>")
            continue
        inner = render_items(item["children"], current)
        if href:  # 型の下に型がある場合は、リンクを残して下にぶら下げる。
            out.append(f"<li>{link}<ul>{inner}</ul></li>")
        else:
            out.append(f"<li><details open><summary>{mark}<span>{label}</span></summary><ul>{inner}</ul></details></li>")
    return "".join(out)


def render(product, root, lang, items, current):
    name = html.escape(product)
    title = f"{name} の目次" if lang == "ja" else f"{name} contents"
    button = "目次" if lang == "ja" else "Contents"
    return (
        f'<button type="button" class="ac-menu-open" popovertarget="ac-menu">{icon("book")}<span>{button}</span></button>'
        f'<nav id="ac-menu" popover aria-label="{title}"><div class="ac-tools"></div>'
        f'<p class="ac-menu-title"><a href="{root}">{name}</a></p><ul>{render_items(items, current)}</ul></nav>'
    )


HEADER = re.compile(r'<header id="alonecraft-header"[^>]*>.*?</header>', re.DOTALL)


def add_menu(path, dist, product, root, lang, items):
    text = path.read_text(encoding="utf-8")
    header = HEADER.search(text)
    if not header:
        return False
    current = normal("/" + path.relative_to(dist).as_posix())
    docfx = ' data-ac-docfx' if 'id="autocollapse"' in text else ""
    text = text[: header.end()] + render(product, root, lang, items, current) + text[header.end():]
    text, heads = re.subn(
        r"</head>", '<link rel="stylesheet" href="/docs-menu.css"><link rel="stylesheet" href="/docs-tree.css"><script src="/docs-tree.js"></script><script src="/docs-menu.js" defer></script></head>',
        text, count=1, flags=re.IGNORECASE,
    )
    text, bodies = re.subn(r"<body\b", f"<body data-ac-menu{docfx}", text, count=1, flags=re.IGNORECASE)
    if heads != 1 or bodies != 1:
        raise ValueError(f"目次の挿入先がありません: {path}")
    path.write_text(text, encoding="utf-8")
    return True


def add_menus(dist):
    counts = {}
    for folder, product, root, lang, items in menus(dist):
        pages = [p for p in sorted((dist / folder).rglob("*.html")) if p.name != "toc.html"]
        items = existing(dist, items)
        counts[folder] = sum(add_menu(p, dist, product, root, lang, items) for p in pages)
        if not counts[folder]:
            raise ValueError(f"目次を差し込めたページがありません: {folder}")
    return counts

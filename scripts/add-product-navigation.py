from pathlib import Path
import re
from sys import argv


def read(path):
    return path.read_text(encoding="utf-8")


def add_header(path, product_href, header):
    html = read(path)
    if 'id="alonecraft-header"' in html:
        raise ValueError(f"共通ヘッダーが既にあります: {path}")
    active_header = header.replace(
        f'href="{product_href}"', f'href="{product_href}" aria-current="page"', 1
    )
    html, heads = re.subn(
        r"</head>", '<link rel="stylesheet" href="/site-navigation.css"></head>', html,
        count=1, flags=re.IGNORECASE,
    )
    html, bodies = re.subn(
        r"<body\b[^>]*>", lambda match: match[0] + "\n" + active_header, html,
        count=1, flags=re.IGNORECASE,
    )
    if heads != 1 or bodies != 1:
        raise ValueError(f"共通ヘッダーの挿入先がありません: {path}")
    path.write_text(html, encoding="utf-8")


def main(dist):
    home = read(dist / "index.html")
    matches = re.findall(r'<header id="alonecraft-header">.*?</header>', home, re.DOTALL)
    if len(matches) != 1:
        raise ValueError("製品一覧から共通ヘッダーを一意に取得できません")
    header = matches[0]
    studio = dist / "AIGameEngine/index.html"
    seamless = dist / "Seamless"
    seamless_href = "https://alonecraft.com/Seamless/"
    if 'id="uno-body"' not in read(studio):
        raise ValueError("Studio のアプリ領域が見つかりません")
    if 'id="autocollapse"' not in read(seamless / "index.html"):
        raise ValueError("Seamless の文書ナビゲーションが見つかりません")
    add_header(studio, "/AIGameEngine/", header)
    for path in seamless.rglob("*.html"):
        if 'id="autocollapse"' in read(path):
            add_header(path, seamless_href, header)


if __name__ == "__main__":
    main(Path(argv[1]))

from pathlib import Path
import re
from sys import argv

from docfx_ja import localize
from docs_menu import add_menus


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


def add_guide_header(product, product_href, header):
    """DocFX の見出しを持たない「図で分かる」「しくみを見る」ページにも、共通ヘッダーを付ける。"""
    for path in [product / "guide.html", *sorted((product / "how").glob("*.html"))]:
        if path.is_file():
            add_header(path, product_href, header)


def main(dist):
    home = read(dist / "index.html")
    matches = re.findall(r'<header id="alonecraft-header">.*?</header>', home, re.DOTALL)
    if len(matches) != 1:
        raise ValueError("製品一覧から共通ヘッダーを一意に取得できません")
    header = matches[0]
    studio = dist / "AIGameEngine/index.html"
    if 'id="uno-body"' not in read(studio):
        raise ValueError("Studio のアプリ領域が見つかりません")
    add_header(studio, "/AIGameEngine/", header)
    seamless = dist / "Seamless"
    if 'id="autocollapse"' not in read(seamless / "index.html"):
        raise ValueError("Seamless の文書ナビゲーションが見つかりません")
    for path in seamless.rglob("*.html"):
        if 'id="autocollapse"' in read(path):
            add_header(path, "https://alonecraft.com/Seamless/", header)
    add_guide_header(seamless, "https://alonecraft.com/Seamless/", header)

    apexpack = dist / "ApexPack"
    apexpack_index = apexpack / "index.html"
    if 'class="hero"' not in read(apexpack_index):
        raise ValueError("ApexPack のトップページが見つかりません")
    add_header(apexpack_index, "https://alonecraft.com/ApexPack/", header)
    add_guide_header(apexpack, "https://alonecraft.com/ApexPack/", header)
    for path in apexpack.rglob("*.html"):
        if path == apexpack_index:
            continue
        if 'id="autocollapse"' in read(path):
            add_header(path, "https://alonecraft.com/ApexPack/", header)

    contextencdec = dist / "ContextEncDec"
    contextencdec_index = contextencdec / "index.html"
    if 'id="contextencdec-top"' not in read(contextencdec_index):
        raise ValueError("ContextEncDec のトップページが見つかりません")
    add_header(contextencdec_index, "https://alonecraft.com/ContextEncDec/", header)
    add_guide_header(contextencdec, "https://alonecraft.com/ContextEncDec/", header)
    for path in contextencdec.rglob("*.html"):
        if 'id="autocollapse"' in read(path):
            add_header(path, "https://alonecraft.com/ContextEncDec/", header)

    # DocFX の定型の英語を日本語にする。
    for folder in (seamless, apexpack, contextencdec):
        print(f"日本語にしたページ: {folder.name} {localize(folder)}")

    # 共通の帯を付けた後で、その下に左の目次を差し込む。
    tokens = Path(__file__).resolve().parent.parent / "src/styles/page-design-tokens.css"
    (dist / "page-design-tokens.css").write_text(tokens.read_text(encoding="utf-8"), encoding="utf-8")
    for folder, count in add_menus(dist).items():
        print(f"目次を付けたページ: {folder} {count}")


if __name__ == "__main__":
    main(Path(argv[1]))

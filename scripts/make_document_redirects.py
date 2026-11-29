"""旧 Omni 入門リファレンス(/Document/Omni/)の古い URL から、新しい文書へ転送するページを作る。

    python3 scripts/make_document_redirects.py dist

redirects/document-omni.json は、{ "<旧ページの道すじ>": "<新しいページの URL>" } の形です。
旧ページの道すじ(例: basics/radial)ごとに、<出力先>/Document/Omni/<道すじ>/index.html を書きます。
道すじが空("")は、旧 Omni の入口(<出力先>/Document/Omni/index.html)です。
<出力先>/Document/index.html(旧トップ)も、新しい文書の入口へ転送します。
Python の標準ライブラリだけで動きます。
"""
import html
import json
import sys
from pathlib import Path

HOME = "https://alonecraft.com/ja/omni/docs/"

TEMPLATE = """<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>移転しました</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="{url}">
<meta http-equiv="refresh" content="0; url={url}">
</head>
<body>
<p>このページは移転しました。<a href="{url}">新しいページへ移動します</a>。</p>
</body>
</html>
"""


def write(page: Path, url: str) -> None:
    if not url.startswith("https://alonecraft.com/"):
        raise SystemExit(f"転送先が alonecraft.com の外です: {page} -> {url}")
    page.parent.mkdir(parents=True, exist_ok=True)
    page.write_text(TEMPLATE.format(url=html.escape(url, quote=True)), encoding="utf-8")


def main(argv):
    if len(argv) != 2:
        print(__doc__)
        return 2
    out = Path(argv[1])
    root = Path(__file__).resolve().parent.parent
    redirects = json.loads((root / "redirects" / "document-omni.json").read_text(encoding="utf-8"))
    for rel, url in redirects.items():
        write(out / "Document" / "Omni" / rel / "index.html", url)
    write(out / "Document" / "index.html", HOME)
    print(f"転送ページを {len(redirects) + 1} 件書きました")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))

from pathlib import Path
from shutil import copytree, ignore_patterns
from sys import argv
import re

ROOT = Path(__file__).resolve().parent.parent
PREFIX = "/AIGameEngine/"
studio = ROOT / "dist/AIGameEngine"
studio.mkdir(parents=True, exist_ok=True)

copytree(
    Path(argv[1]),
    studio,
    dirs_exist_ok=True,
    ignore=ignore_patterns("*.gz", "*.br", "*.map", "*.c", "*.props", "*.targets"),
)

index = studio / "index.html"
html = index.read_text(encoding="utf-8")
package_paths = re.findall(r' (?:src|href)="(/AIGameEngine/package_[a-f0-9]+/[^"]+)"', html)
if not package_paths or any(not (studio / url.removeprefix(PREFIX)).is_file() for url in package_paths):
    raise SystemExit("Studio の Uno ファイルが配信パスにありません。")

links = ['<a href="/TopPage/">製品一覧</a>']
for relative_url, label in (("docs/", "説明書"), ("demo/", "TopDown デモ")):
    if (studio / relative_url / "index.html").is_file():
        links.append(f'<a href="{PREFIX}{relative_url}">{label}</a>')
html = html.replace("<html>", '<html lang="ja">', 1)
html = html.replace(
    "</head>",
    """    <title>AIGameEngine Studio</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <style>
        #studio-site-nav { position: absolute; inset: 0 0 auto; z-index: 1; height: 2.25rem;
            box-sizing: border-box; display: flex; align-items: center; gap: 1rem; padding-inline: 1rem;
            background: #181b22; color: #fff; font: 0.875rem system-ui, sans-serif; }
        #studio-site-nav a { color: inherit; }
        #uno-body { position: absolute; inset: 2.25rem 0 0; }
    </style>
</head>""",
    1,
)
html = html.replace(
    "<body>",
    '<body>\n    <nav id="studio-site-nav" aria-label="Studio のリンク">' + " ".join(links) + "</nav>",
    1,
)
index.write_text(html, encoding="utf-8")

config = studio / "uno-config.js"
settings = config.read_text(encoding="utf-8")
if (f'["UNO_BOOTSTRAP_WEBAPP_BASE_PATH"] = "{PREFIX}";' not in settings
        or f'.uno_app_base = "{PREFIX}package_' not in settings):
    raise SystemExit("Studio の Uno ルート設定が配信パスと一致しません。")

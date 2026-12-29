"""DocFX が作るページの決まり文句(見出し・操作の言葉)を日本語にする。

対象は DocFX の定型の形だけ。説明文、型名、メンバー名は変えない。
"""
import json
import re

# 見出しと定義の名前。
SECTIONS = {
    "Namespaces": "名前空間",
    "Classes": "クラス",
    "Structs": "構造体",
    "Interfaces": "インターフェース",
    "Enums": "列挙型",
    "Delegates": "デリゲート",
    "Constructors": "コンストラクター",
    "Fields": "フィールド",
    "Properties": "プロパティ",
    "Methods": "メソッド",
    "Events": "イベント",
    "Operators": "演算子",
    "Explicit Interface Implementations": "明示的なインターフェースの実装",
    "Members": "メンバー",
    "Namespace": "名前空間",
    "Assembly": "アセンブリ",
    "Package": "パッケージ",
    "Inheritance": "継承",
    "Derived": "派生",
    "Inherited Members": "継承したメンバー",
    "Implements": "実装するインターフェース",
    "Extension Methods": "拡張メソッド",
    "Declaration": "宣言",
    "Parameters": "引数",
    "Type Parameters": "型引数",
    "Returns": "戻り値",
    "Field Value": "フィールドの値",
    "Property Value": "プロパティの値",
    "Event Type": "イベントの型",
    "Exceptions": "例外",
    "Overrides": "上書き元",
    "Remarks": "解説",
    "Examples": "使用例",
    "See Also": "関連項目",
}

# 型のページの題名の頭。
KINDS = {
    "Namespace": "名前空間",
    "Class": "クラス",
    "Struct": "構造体",
    "Interface": "インターフェース",
    "Enum": "列挙型",
    "Delegate": "デリゲート",
}

# 画面の操作でブラウザーが後から使う言葉。
MESSAGES = {
    "inThisArticle": "目次",
    "searchResultsCount": "「{query}」の検索結果 {count} 件",
    "searchNoResults": "「{query}」は見つかりません",
    "tocFilter": "題名で絞り込む",
    "nextArticle": "次へ",
    "prevArticle": "前へ",
    "themeLight": "明るい",
    "themeDark": "暗い",
    "themeAuto": "自動",
    "changeTheme": "明るさを切り替える",
    "copy": "コピー",
    "downloadPdf": "PDF をダウンロード",
}

# 一番上の目次(toc.json)の名前。ページの上の道順は、画面側がここから作る。
NAVIGATION = {
    "Home": "ホーム",
    "Guides": "ガイド",
    "Architecture": "設計",
    "Performance & Tuning": "性能",
    "Vision": "今後の方針",
    "API Reference": "API リファレンス",
}

ATTRIBUTES = {
    'title="View source"': 'title="ソースを見る"',
    'placeholder="Search"': 'placeholder="検索"',
    'aria-label="Search"': 'aria-label="検索"',
    'aria-label="Show table of contents"': 'aria-label="目次を開く"',
    'aria-label="Toggle navigation"': 'aria-label="メニューを開く"',
    'aria-label="Close"': 'aria-label="閉じる"',
}

_names = "|".join(sorted(map(re.escape, SECTIONS), key=len, reverse=True))
_kinds = "|".join(KINDS)
HEADING = re.compile(rf"(<h[2-4]\b[^>]*>\s*)({_names})(\s*(?:</h[2-4]>|<a\b))")
TERM = re.compile(rf"(<dt>)({_names})(</dt>)")
TITLE = re.compile(rf"(<title>|<h1\b[^>]*\bdata-uid=[^>]*>\s*)({_kinds})( )")
MESSAGE = re.compile(r'(<meta name="loc:(\w+)" content=")[^"]*(">)')


def translate(html):
    html = re.sub(r'<html(?: lang="en")?>', '<html lang="ja">', html, count=1)  # 言語の指定が無い製品もある。
    html = MESSAGE.sub(lambda m: m[1] + MESSAGES.get(m[2], "") + m[3] if m[2] in MESSAGES else m[0], html)
    html = HEADING.sub(lambda m: m[1] + SECTIONS[m[2]] + m[3], html)
    html = TERM.sub(lambda m: m[1] + SECTIONS[m[2]] + m[3], html)
    html = TITLE.sub(lambda m: m[1] + KINDS[m[2]] + m[3], html)
    html = re.sub(r'(class="edit-link">)Edit this page(</a>)', r"\1このページを編集\2", html)
    html = re.sub(r'(id="tocOffcanvasLabel">)Table of Contents(</h5>)', r"\1目次\2", html)
    html = re.sub(r"(<title>|<h1\b[^>]*>\s*)API Reference\b", r"\1API リファレンス", html)
    for before, after in ATTRIBUTES.items():
        html = html.replace(before, after)
    return html


def translate_navigation(path):
    data = json.loads(path.read_text(encoding="utf-8"))
    for item in data["items"]:
        item["name"] = NAVIGATION.get(item["name"], item["name"])
    path.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")


def localize(folder):
    """フォルダーの中の DocFX のページを書き換えて、件数を返す。"""
    count = 0
    for path in folder.rglob("*.html"):
        text = path.read_text(encoding="utf-8")
        if 'id="autocollapse"' not in text:
            continue
        path.write_text(translate(text), encoding="utf-8")
        count += 1
    if not count:
        raise ValueError(f"日本語にする DocFX のページがありません: {folder}")
    translate_navigation(folder / "toc.json")
    return count

---
title: API リファレンスの読み方
editUrl: false
description: API リファレンスの範囲(何が正式な公開 API か)、ページの読み方、分類の一覧。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a></nav>

API リファレンスは、Omni の公開インターフェースの正確な仕様を確かめるためのものです。使い方を学ぶには [開発者ガイド](/ja/omni/docs/developer/) を読んでください。

## 公開 API の範囲

**ここに載っている型とメンバーだけが、Omni の正式な公開 API です。**

Omni のソースには、C# の `public` が付いていても、内部の都合でそうなっているだけの型とメンバーがあります。それらは公開 API ではなく、予告なく変わります。載せる基準は次のとおりです。

1. 利用者向けの文書に、API として書かれている
2. Add Component か Create メニューに出る(利用者が直接さわる部品)
3. 上の API の引数・戻り値として必要

型の一部だけが公開 API の場合、そのページに「一部のメンバーだけが正式な公開 API です」と表示します。

## ページの作られ方

- 型、メンバー、シグネチャ、属性、既定値、定義ファイルは、ソースコードから自動で作っています。手では直しません。
- 説明の文は、別に書いたものをページへ組み込んでいます。説明がまだ無いメンバーには「(説明はまだありません)」と表示します。
- 「実験的な API です」と表示された型は、名前・引数・挙動が変わることがあります。

## 分類

| 分類 | 内容 |
| --- | --- |
| [C# Runtime API](/ja/omni/docs/api/csharp/runtime/) | 実行時の型(コンポーネント、Logical の型、単位、描画の接続など) |
| [C# Editor API](/ja/omni/docs/api/csharp/editor/) | Editor の型(ビルド、設定、シェーダーの変換、不具合の報告) |
| [HLSL API](/ja/omni/docs/api/hlsl/) | 公開の include と関数 |
| [Shader Properties](/ja/omni/docs/api/shaderproperties/) | グローバルのプロパティと、Omni のシェーダーのプロパティ |
| [Shader Keywords と define](/ja/omni/docs/api/shaderkeywords/) | キーワードと公開の define |
| [Shader Graph API](/ja/omni/docs/api/shadergraph/) | Custom Function の入口 |
| [Shader Injection API](/ja/omni/docs/api/shaderinjection/) | 変換器が解釈する指示と、登録用の資産 |
| [イベントとコールバック](/ja/omni/docs/api/events/) | 公開 API のイベントとコールバックの一覧 |
| [設定リファレンス](/ja/omni/docs/api/configuration/) | Inspector の項目、プロジェクトに作られるファイル、メニュー |

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

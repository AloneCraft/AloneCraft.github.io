---
title: 開発者ガイドの使い方
editUrl: false
description: 開発者ガイドの読み方。正式な公開 API の範囲、コード例の約束、実験的な API の扱い、ページの一覧。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a></nav>

開発者ガイドは、C# やシェーダーから Omni を使うための手順とコード例を載せます。型やメンバーの正確な仕様は、[API リファレンス](/ja/omni/docs/api/) で確かめてください。

## 正式な公開 API の範囲

この章でいう公開 API は、API リファレンスに載っている型とメンバーだけです。

- C# の `public` が付いていても、内部の都合で公開になっているものは公開 API ではありません。予告なく変わることがあります。
- 載せる基準は次の 3 つのどれかです。利用者向けの文書で API として書かれている。Add Component か Create メニューに出る。公開 API の引数や戻り値として必要。

## コード例の読み方

- コード例は、公開 API だけを使います。
- 型の名前は `Omni.Logical.Transform` のように、名前空間から書きます。
- Logical Transform をコードから足すときは、`AddComponent` を直接呼ばず、`Omni.Logical.Transform.AddTo(gameObject)` を使います。`AddComponent` では、親に Logical Transform が無いとき、Editor が確認の画面を出して止まることがあるためです。`AddTo` は、足りない親を根から順に付けます。

## 実験的な API

- API リファレンスで「実験的な API です」と表示された型は、名前、引数、挙動が変わることがあります。
- 実験的な機能を使うコードは、将来の版で書き直しが必要になることがあります。

## ページの一覧

### C# から使う

- [C# から Omni を制御する](/ja/omni/docs/developer/csharp-control/)
- [Runtime API の使い方](/ja/omni/docs/developer/runtime-api/)
- [Editor API の使い方](/ja/omni/docs/developer/editor-api/)
- [論理座標と描画座標を扱う](/ja/omni/docs/developer/logical-and-render-coordinates/)

### シェーダー

- [独自のシェーダーを対応させる](/ja/omni/docs/developer/custom-shaders/)
- [AI にシェーダーの変換を依頼する](/ja/omni/docs/developer/ai-shader-conversion/)
- [HLSL の関数を使う](/ja/omni/docs/developer/hlsl-functions/)
- [Shader Graph と連携する](/ja/omni/docs/developer/shader-graph/)
- [シェーダーの変換・注入の仕組みを使う](/ja/omni/docs/developer/shader-injection/)

### 描画とほかの仕組みとつなぐ

- [独自の GPU 描画とつなぐ](/ja/omni/docs/developer/external-draw-paths/)
- [既存の描画の仕組みと統合する](/ja/omni/docs/developer/renderer-features/)
- [手続きの地形生成とつなぐ](/ja/omni/docs/developer/procedural-terrain/)(実験的)
- [物理演算と連携する](/ja/omni/docs/developer/physics/)(検証中)
- [ECS(DOTS)と連携する](/ja/omni/docs/developer/ecs/)(未対応)
- [ほかのアセットと連携する](/ja/omni/docs/developer/third-party-assets/)
- [Sequencer をコードから使う](/ja/omni/docs/developer/sequencer-api/)
- [独自の Editor 拡張を作る](/ja/omni/docs/developer/editor-extensions/)(検証中)

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

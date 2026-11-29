---
title: ユーザーガイドの使い方
editUrl: false
description: ユーザーガイドの構成(8 つの区分)、機能のページが共通で持つ項目、ページの一覧。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a></nav>

ユーザーガイドは、Omni の機能を 1 つずつ説明します。Unity の基本を知っていれば、内部の仕組みを知らなくても使えるように書いています。

## 始める前に

- 初めて使うなら、先に [クイックスタート](/ja/omni/docs/quick-start/) を終えてください。
- 機能の仕組みを数式で知りたいときは、[技術仕様](/ja/omni/docs/technical/) を読んでください。
- 困ったときは、[サポートの入口](/ja/omni/docs/support/) を読んでください。

## 機能のページの項目

各機能のページは、次の項目を同じ順で持ちます。

| 項目 | 中身 |
| --- | --- |
| 目的 | 何のための機能か |
| 使う場面 | どんなときに使うか |
| 操作 | 手順。Editor の画面の言葉は、画面の表記のまま書く |
| 設定項目 | 項目の意味、既定値、取れる値の範囲 |
| 設定を変えたときの結果 | どの設定を、どう変えると、何が変わるか |
| ほかの機能との関係 | 一緒に使う機能、影響し合う機能 |
| 注意 | 制限や、つまずきやすい点。実装されていないことは、されていないと書く |
| 関連 | 関連するページ |

設定項目の名前、型、既定値の一覧は、ページには重複して書きません。[Inspector の設定項目](/ja/omni/docs/user-guide/inspector-reference/) から、API リファレンスの設定リファレンスへ案内します。

## ページの一覧

準備中のページは、まだ本文が書かれていないことがあります。

### 基本

- [基本操作](/ja/omni/docs/user-guide/basic-operations/)
- [Verification Hub で描画を確かめる](/ja/omni/docs/user-guide/verification-hub/)

### Omni Manager

- [Omni Manager の全体](/ja/omni/docs/user-guide/omni-manager/)
- [Materials タブ](/ja/omni/docs/user-guide/omni-manager-materials/)
- [Shaders タブ](/ja/omni/docs/user-guide/omni-manager-shaders/)
- [Scene BRG タブ](/ja/omni/docs/user-guide/omni-manager-scene-brg/)
- [Bake タブ](/ja/omni/docs/user-guide/omni-manager-bake/)

### カメラと空間

- [Logical Transform](/ja/omni/docs/user-guide/logical-transform/)
- [カメラの管理](/ja/omni/docs/user-guide/camera/)
- [Scene View の操作](/ja/omni/docs/user-guide/scene-view/)
- [観察カメラ](/ja/omni/docs/user-guide/observer-camera/)

### マテリアルとシェーダー

- [マテリアルの管理](/ja/omni/docs/user-guide/materials/)
- [シェーダーの管理](/ja/omni/docs/user-guide/shaders/)
- [シェーダーの変換](/ja/omni/docs/user-guide/shader-conversion/)
- [Shader Graph](/ja/omni/docs/user-guide/shader-graph/)
- [VFX Graph](/ja/omni/docs/user-guide/vfx-graph/)

### 照明と影

- [ライティング](/ja/omni/docs/user-guide/lighting/)
- [シャドウ](/ja/omni/docs/user-guide/shadows/)
- [Light Probe・APV・Lightmap](/ja/omni/docs/user-guide/light-probes/)

### エフェクトと地形

- [Fog](/ja/omni/docs/user-guide/fog/)
- [パーティクル](/ja/omni/docs/user-guide/particles/)
- [Soft Particle](/ja/omni/docs/user-guide/soft-particles/)
- [Depth Fade(Scene Depth を使う表現)](/ja/omni/docs/user-guide/depth-fade/)
- [Decal](/ja/omni/docs/user-guide/decals/)
- [Terrain と草木](/ja/omni/docs/user-guide/terrain/)

### 描画の設定とビルド

- [レンダリングパイプラインの設定](/ja/omni/docs/user-guide/rendering-pipeline/)
- [Forward と Forward+](/ja/omni/docs/user-guide/forward-and-forward-plus/)
- [ポストプロセスと Motion Vectors](/ja/omni/docs/user-guide/post-processing/)
- [Scene BRG(一括描画)](/ja/omni/docs/user-guide/scene-brg/)
- [ビルド](/ja/omni/docs/user-guide/build/)
- [プラットフォームの互換性](/ja/omni/docs/user-guide/platforms/)
- [パフォーマンス](/ja/omni/docs/user-guide/performance/)

### そのほか

- [Sequencer と Pose Bake](/ja/omni/docs/user-guide/sequencer/)
- [天体カタログ](/ja/omni/docs/user-guide/celestial-catalog/)
- [Inspector の設定項目](/ja/omni/docs/user-guide/inspector-reference/)
- [実験的機能](/ja/omni/docs/user-guide/experimental-features/)
- [制限事項](/ja/omni/docs/user-guide/limitations/)

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

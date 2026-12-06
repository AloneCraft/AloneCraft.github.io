---
title: 初期設定
editUrl: false
description: Omni を使い始める前に必要な設定だけを書く。URP の Renderer を Forward+ にし、ビルドするときの Graphics API を確かめる。
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/quick-start/">クイックスタート</a></nav>

最初に必要な設定は、URP の Renderer の Rendering Path だけです。Editor で見るだけなら、ほかの設定は要りません。

## 設定する理由

Omni は、物体をまとめて描く仕組み(Scene BRG)を使います。URP の Renderer が Forward のままだと、この仕組みは止まり、通常の Renderer で描きます。このとき間違った照明は出ませんが、点光源とスポットライト、およびその影は、まとめて描く物体には当たりません。これは標準の Unity でも同じ挙動です。

| Renderer の Rendering Path | Omni での扱い |
| --- | --- |
| Forward+ | 推奨。まとめて描く速さと、すべての光が使える |
| Forward | 使える。Omni は Scene BRG を止め、通常の描画に戻す |
| Deferred、Deferred+ | 対応しない。RadialCamera を含む Scene の Player のビルドが止まる |

詳しい理由は、[Forward と Forward+](/ja/omni/docs/user-guide/forward-and-forward-plus/)にあります。

## 手順

### 1. URP の資産を見つける

1. `Edit > Project Settings` を開き、`Graphics` を選びます。
2. 描画パイプラインの資産の欄を見ます。[動作環境を確かめる](/ja/omni/docs/quick-start/check-environment/)で確かめた URP の資産です。
3. 欄の資産をクリックすると、Project ウィンドウで資産が強調されます。

| 使用中のQualityレベルの Render Pipeline Asset | 開く資産 |
| --- | --- |
| 資産が割り当てられている | Qualityが指すURP資産 → そのRenderer Data |
| 欄が空 | Graphicsの既定のURP資産 → そのRenderer Data |

### 2. Renderer の Rendering Path を Forward+ にする

1. Project ウィンドウで URP の資産を選びます。
2. Inspector の `Renderer List` から、使っている Renderer(`Universal Renderer Data`)を選びます。
3. Inspector の `Rendering Path` を `Forward+` にします。

Quality の品質レベルごとに別の URP の資産を使っているときは、使うレベルの資産でも同じ設定にします。Player をビルドするときは、ビルド対象の品質レベルが参照するすべての URP の資産の Renderer が、Forward か Forward+ である必要があります。使っていないレベルの Deferred でも、ビルドが止まります。

### 3. Graphics API を確かめる(ビルドするときだけ)

[動作環境を確かめる](/ja/omni/docs/quick-start/check-environment/)の手順 4 を見ます。Windows は Direct3D 12、Web は WebGPU だけです。

## 設定しないもの

- Omni は、独自の品質プロファイルや品質設定を持ちません。品質は、プロジェクトの URP の資産と Quality Settings で調整します。
- Omni が必要とする SSAO と モーションベクトルの設定は、[対数レンダリングへ切り替える](/ja/omni/docs/quick-start/switch-to-radial/)ときに、Omni が自動で設定します。

## うまくいかないとき

- Forward のままでよいときは、何もしなくて構いません。Omni Manager が、Scene BRG が止まっている理由を通知します。
- 画面に何も映らない、光が当たらない、ビルドが止まる、などの場合は、[トラブルシューティング](/ja/omni/docs/support/troubleshooting/)を見ます。

## 関連

- [サンプルの Scene を開く](/ja/omni/docs/quick-start/sample-scene/)
- [Forward と Forward+](/ja/omni/docs/user-guide/forward-and-forward-plus/)
- [レンダリングパイプラインの設定](/ja/omni/docs/user-guide/rendering-pipeline/)

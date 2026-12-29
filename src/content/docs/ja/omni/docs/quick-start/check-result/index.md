---
title: 結果を確かめる
editUrl: false
description: Play して、近くと遠くが同時に見えることを確かめる。期待と違うときに、Verification Hub とトラブルシューティングへ進む道。
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/quick-start/">クイックスタート</a></nav>

Play して、Game View に近くの球と遠くの天体が同時に映ることを確かめます。標準の描画と見比べる方法と、期待と違うときの調べ方も書きます。

## 前提

- [物体を置く](/ja/omni/docs/quick-start/place-objects/)まで済んでいます。
- Omni Manager の切替欄で、`開いているシーンのカメラ` の行が `対数レンダリング` です。

## 手順

### 1. Play して見る

1. Editor 上部の Play ボタンを押します。
2. Game View を見ます。
3. 次が同時に映っていることを確かめます。
   - 10 m 先の 2 m の球(`Sphere 10 m`)
   - 10 km 先の丘(`Hill 10 km`)
   - 100 万 km 先の天体(`Moon-sized 1 million km`)
   - 1 光年先の天体(`Star-sized 1 light year`)と、自分で置いた `My Star`
4. Play を止めます。

距離は 10 m から 1 光年まで、約 15 けた違います。対数レンダリングでは、距離を対数で圧縮して描くので、すべてが 1 つの画面に収まります。向きは変わらないので、各天体は、画面の同じ位置に見えます。

### 2. 標準の描画と見比べる(任意)

Play 中に、同じ視点のまま標準と対数を切り替えられます。

1. Play を止めます。
2. `Main Camera` の Inspector で `Add Component` を押し、`Omni/Radial Camera Toggle` を付けます。
3. Play します。
4. 画面の左上のボタン、または F8 キーで、標準と対数を切り替えます。

- 切り替わるのは、`RadialCamera` の有効と無効だけです。無効のときは、標準の描画と同じ見た目になります。
- Play 中の変更は、Play を止めると元に戻ります。Scene には保存されません。
- 標準の Material のままの Scene では、先に [対数レンダリングへ切り替える](/ja/omni/docs/quick-start/switch-to-radial/)を適用します。標準の Material を持つ物体は、`RadialCamera` が有効な間は表示されません。

### 3. Console を見る

Play の前後で、Console に `[Omni]` で始まる警告やエラーが出ていないかを確かめます。

## 期待と違うとき

| 症状 | 見る所 |
| --- | --- |
| 何も映らない | `RadialCamera` が有効か。Material が対数版か([対応シェーダーを確かめる](/ja/omni/docs/quick-start/supported-shaders/)) |
| 切り替えた直後の最初の Play が止まる | もう一度 Play します。繰り返し止まるときは、Omni Manager の `一括描画(BRG)` のタブで再生成します |
| 一部が黄色と黒の斜線になる | 診断表示です([対応シェーダーを確かめる](/ja/omni/docs/quick-start/supported-shaders/)) |
| Scene を開き直したら標準に戻った | `RadialCamera` は Scene の変更です。保存して残すときは、手で付けて保存します |
| 光や影が当たらない | URP の Renderer の Rendering Path を Forward+ にします([初期設定](/ja/omni/docs/quick-start/initial-setup/)) |

開発用プロジェクトで描画経路を詳しく調べる手順は [Verification Hub](/ja/omni/docs/user-guide/verification-hub/) を参照してください。

### それでも直らないとき

[トラブルシューティング](/ja/omni/docs/support/troubleshooting/)を見ます。描画の不具合を撮影して報告する手順は、パッケージの `Documentation/IssueReporting.md` にあります。

## 関連

- [次に読むもの](/ja/omni/docs/quick-start/next-steps/)
- [Verification Hub](/ja/omni/docs/user-guide/verification-hub/)
- [トラブルシューティング](/ja/omni/docs/support/troubleshooting/)
- [既知の問題](/ja/omni/docs/support/knownissues/)

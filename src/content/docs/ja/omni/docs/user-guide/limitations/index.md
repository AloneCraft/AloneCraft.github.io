---
title: 制限事項
editUrl: false
description: 対数レンダリングの機能ごとの制限を 1 か所に集めた一覧。各行は、詳しい説明のあるページへのリンクです。
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/user-guide/">ユーザーガイド</a></nav>

機能ごとの制限を、1 か所に集めた一覧です。**説明はここでは繰り返しません。** 各行のリンク先に、原因、標準の Unity との違い、回避の方法があります。

## 目的

「できないこと」と「気をつけること」を、先に知ることです。

## 使う場面

- 機能を採用する前に、制限を確かめるとき。
- 「不具合かもしれない」と思ったとき、まずここで該当を探すとき。

## 操作

1. 下の表で、使う機能の行を探します。
2. 右の列のリンクから、詳しいページを開きます。
3. 症状から探すときは、[トラブルシューティング](/ja/omni/docs/support/troubleshooting/)も使えます。

## 描画と照明

| 制限 | 一言で | 詳しいページ |
| --- | --- | --- |
| Forward では、一括描画の物体に点光源・スポットライトが当たらない | 標準の URP の制限。Forward+ を使う | [Forward と Forward+](/ja/omni/docs/user-guide/forward-and-forward-plus/)、[描画と照明の症状](/ja/omni/docs/support/troubleshooting/rendering-and-lighting/) |
| Deferred、Deferred+ は未対応 | 使うと Player のビルドが止まる | [Forward と Forward+](/ja/omni/docs/user-guide/forward-and-forward-plus/)、[ビルド](/ja/omni/docs/user-guide/build/) |
| 表示の Root を動かすと Light Probe の照明が標準と違う | 専用の部品を付け、Scene BRG で描く | [Light Probe・APV・Lightmap](/ja/omni/docs/user-guide/light-probes/) |
| Lightmap・Light Probe・Reflection Probe は原点の近くで焼く | 遠い場所で焼くと光や影がずれる | [ライティング](/ja/omni/docs/user-guide/lighting/)、[Light Probe・APV・Lightmap](/ja/omni/docs/user-guide/light-probes/) |
| 物理の照明を渡せない描き方は、照明を出さずに止まる | もっともらしい絵を出さない(Fail Closed) | [ライティング](/ja/omni/docs/user-guide/lighting/) |
| とても大きな 1 枚の面が、近くの物体を覆う | 細かく分割して作る | [数値と幾何の限界](/ja/omni/docs/technical/limits/)、[描画と照明の症状](/ja/omni/docs/support/troubleshooting/rendering-and-lighting/) |
| とても長い・遠くにずれた Mesh は崩れる | 長さと頂点のずれに上限がある | [数値と幾何の限界](/ja/omni/docs/technical/limits/) |
| 木星・土星級の巨大な球が角ばって見える | 確立した回避策はない | [数値と幾何の限界](/ja/omni/docs/technical/limits/) |

## Material・シェーダー

| 制限 | 一言で | 詳しいページ |
| --- | --- | --- |
| 変換できない Material は、黄色と黒の斜線で出る | 推測で似たシェーダーへ置き換えない | [シェーダー変換](/ja/omni/docs/user-guide/shader-conversion/)、[表示されない・変わらない](/ja/omni/docs/support/troubleshooting/not-visible/) |
| 2D(Sprite、Mesh2D)は対数にならない | 標準のまま残る | [シェーダーの管理](/ja/omni/docs/user-guide/shaders/) |
| TextMesh Pro の文字は、既定の種類だけが自動で切り替わる | Overlay などの特別な種類は、Shader Graph 版を使うか、代わりを登録する | [Shader Graph](/ja/omni/docs/user-guide/shader-graph/#textmesh-pro-の文字) |
| 版の範囲より新しい URP は変換が止まることがある | URP 17.7.x が検証した版 | [対応表](/ja/omni/docs/support/compatibility/) |

## 一括描画(Scene BRG)

| 制限 | 一言で | 詳しいページ |
| --- | --- | --- |
| SpeedTree は一括描画に載らない | 通常の描画になる | [Scene BRG](/ja/omni/docs/user-guide/scene-brg/) |
| Edit Mode で Material を変えても見た目が変わらないことがある | BRG 用の Material を作り直す | [Scene BRG](/ja/omni/docs/user-guide/scene-brg/) |
| 実行中に Material、Mesh、Layer、影の設定を替えた Renderer は、通常の描画へ戻る | 次に作り直すときに一括描画へ戻る | [Scene BRG](/ja/omni/docs/user-guide/scene-brg/) |
| `Renderer.forceRenderingOff` は反映されない | `Renderer.enabled` を使う | [Scene BRG](/ja/omni/docs/user-guide/scene-brg/) |
| 切り替えた直後の最初の Play が止まることがある | もう一度 Play する | [Scene BRG](/ja/omni/docs/user-guide/scene-brg/)、[操作と状態の症状](/ja/omni/docs/support/troubleshooting/operation-and-state/) |
| Particle System、VFX は一括描画に載らない | 通常の描画で描く | [パーティクル](/ja/omni/docs/user-guide/particles/)、[VFX Graph](/ja/omni/docs/user-guide/vfx-graph/) |

## 効果

| 制限 | 一言で | 詳しいページ |
| --- | --- | --- |
| VFX: MaterialPropertyBlock が届かない。原点から遠い VFX は 32 個まで | 一部の出力は検証の対象がない | [VFX Graph](/ja/omni/docs/user-guide/vfx-graph/) |
| Particle System: Simulation Space が Local 以外は未検証 | 確かめていない | [パーティクル](/ja/omni/docs/user-guide/particles/) |
| Decal: Renderer Feature の方式ごとの対応は未検証 | 描かれないときの確かめ方がある | [Decal](/ja/omni/docs/user-guide/decals/) |
| Terrain: 5 レイヤー以上は標準の Terrain 表示になる | 4 レイヤーまで | [Terrain と草木](/ja/omni/docs/user-guide/terrain/) |
| 保存しない patch の LOD の有無は未確認 | 確かめていない | [Terrain と草木](/ja/omni/docs/user-guide/terrain/) |

## プラットフォーム・ビルド

| 制限 | 一言で | 詳しいページ |
| --- | --- | --- |
| Android、iOS、tvOS、visionOS、WebGL 2、OpenGL ES 3.0、macOS の OpenGL は未対応 | ビルドの開始で止まる | [プラットフォームの互換性](/ja/omni/docs/user-guide/platforms/)、[対応表](/ja/omni/docs/support/compatibility/) |
| Direct3D 11 は対応の対象外。Metal、Linux、コンソールは未検証 | ビルドは止めない | [対応表](/ja/omni/docs/support/compatibility/) |
| DOTS / Entities Graphics は対数の対象外 | 切替とビルドの前に止まる | [ビルド](/ja/omni/docs/user-guide/build/)、[実験的機能](/ja/omni/docs/user-guide/experimental-features/) |
| Strip Unused Variants が無効、BRG の variant が除かれる設定などで止まる | 設定を直す | [レンダリングパイプラインの設定](/ja/omni/docs/user-guide/rendering-pipeline/)、[ビルド](/ja/omni/docs/user-guide/build/) |

## 操作と状態

| 制限 | 一言で | 詳しいページ |
| --- | --- | --- |
| 保存すると標準に戻る、Camera の設定が消える | `RadialCamera` は Scene の変更 | [操作と状態の症状](/ja/omni/docs/support/troubleshooting/operation-and-state/) |
| Play せずにデモを開くとキーが効かない | Unity の Game View の仕様 | [操作と状態の症状](/ja/omni/docs/support/troubleshooting/operation-and-state/) |
| 検証 Hub(Omni の開発プロジェクトだけにある)で「Unsupported」が多い | 不具合ではない | [検証 Hub](/ja/omni/docs/user-guide/verification-hub/) |
| デモを開いても何も映らない | 標準レンダリングで配るため。対数へ切り替える | [表示されない・変わらない](/ja/omni/docs/support/troubleshooting/not-visible/) |

## そのほか

| 制限 | 一言で | 詳しいページ |
| --- | --- | --- |
| `PoseBake` を作る画面がない | スクリプトで作る | [Sequencer と Pose Bake](/ja/omni/docs/user-guide/sequencer/) |
| 実験的機能は正式にはサポートしない | API と挙動が変わる | [実験的機能](/ja/omni/docs/user-guide/experimental-features/) |
| 天体カタログの資産に専用の編集画面がない | Inspector で編集する | [天体カタログ](/ja/omni/docs/user-guide/celestial-catalog/) |

## 設定項目

該当なし。このページは一覧で、設定項目を持ちません。

## 設定を変えたときの結果

<details class="omni-fold">
<summary>開いて読む</summary>


該当なし。各制限を避ける設定は、リンク先にあります。

</details>

## ほかの機能との関係

<details class="omni-fold">
<summary>開いて読む</summary>


利用者に影響する未修正の不具合は、[既知の問題](/ja/omni/docs/support/knownissues/)にも載せます。

</details>

## 注意

- この一覧は、確かめた範囲の制限です。載っていないことは、対応しているという意味ではありません。確かめていない環境は[対応表](/ja/omni/docs/support/compatibility/)で「未検証」です。
- 制限は版ごとに変わります。直ったものは、リンク先と[変更履歴](/ja/omni/docs/support/changelog/)で確かめてください。

## 関連

- [トラブルシューティング](/ja/omni/docs/support/troubleshooting/)
- [既知の問題](/ja/omni/docs/support/knownissues/)
- [対応表](/ja/omni/docs/support/compatibility/)
- [数値と幾何の限界](/ja/omni/docs/technical/limits/)

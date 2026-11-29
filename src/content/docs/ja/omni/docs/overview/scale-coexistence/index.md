---
title: 巨大な空間と微小な空間の共存
editUrl: false
description: ナノメートルの物体と惑星を同じ Scene に置ける理由と、扱える範囲(約 ±3.96×10²⁸ m、位置の細かさ約 1.26×10⁻²⁹ m)を紹介します。確かめられる検証用 Scene も案内します。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/overview/">製品紹介</a></nav>

Omni では、ナノメートルの物体と惑星を、**同じ Scene の、同じ空間に置けます**。カメラも 1 台です。別々の Scene や、重ねたカメラは要りません。

## なぜ置けるのか

理由は 2 つあります。

1. **位置が、どこでも同じ細かさで持たれます。** Omni は、位置を 192 bit の固定小数点(Logical 座標)で持ちます。原点から遠くても、位置の細かさは変わりません。Unity の `float` は、遠いほど粗くなります。
2. **描くときに、距離を縮めます。** 近くの物は形を保ち、遠くの物を縮めて、同じ画面に収めます([放射対数レンダリングを直感で理解する](/ja/omni/docs/overview/radial-log-rendering/))。

次の図で、遠くに置いた小さな物が、Unity の `float` と Omni の Logical でどう見えるかを比べられます。「原点からの距離」を右へ動かすと、左の `float` の形が崩れ、最後は点につぶれます。「動かす」を押すと、`float` では位置がカクカクと飛ぶ様子も見えます。

<iframe class="omni-interactive" src="/omni/docs/shared/Interactive/far-small-object/index.html" title="遠くに置いた小さな物は、どう見えるか" loading="lazy" height="820"></iframe>

図が表示されない場合は、[操作できる図を単独で開きます](/omni/docs/shared/Interactive/far-small-object/index.html)。

## 扱える範囲

| 項目 | 値 |
| --- | --- |
| 位置の範囲 | 約 ±3.96×10²⁸ m(2⁹⁵ m 未満) |
| 位置の細かさ | 約 1.26×10⁻²⁹ m(2⁻⁹⁶ m)。どこでも同じ |

観測できる宇宙の半径は、約 4.4×10²⁶ m です。この範囲に収まります。陽子の大きさ(約 10⁻¹⁵ m)も、同じ細かさで置けます。

位置の細かさと、画面に見える細かさは別です。画面に出すときは、GPU が扱える有限の値へ変えます。画面の細かさは、カメラの設定と解像度で決まります。

あふれるかもしれない計算は、黙って丸めたり上限で止めたりせず、失敗を返します。

## 検証用 Scene で確かめる

Omni 本体の `Verification/Examples` に、大きさの違う物を見比べる Scene があります。Project ウィンドウで `Packages` の `Omni` を開くと、見つかります。ダブルクリックすると、標準の描画、Omni の対数描画、CPU の見本を、同じ視点で並べて見られます。

| Scene | 見るもの |
| --- | --- |
| `Scale_NanometresAndMetres.unity` | ナノメートルの形と、メートルの形 |
| `Scale_MillimetresAndMetres.unity` | 約 1 mm の形と、約 1 m の形 |
| `Scale_EightMetresToPlanetSize.unity` | 直径 8 m、4,096 m、16,777,216 m の球の輪郭 |

デモの [CosmicScale](/ja/omni/docs/overview/demos/#cosmicscale) は、カメラが後ろへ下がり続けて、陽子から観測できる宇宙までを見せます。

## 注意すること

- **位置の精度と、見た目の精度は別です。** 位置は細かく持てても、描く物の形(Mesh の頂点)は `float` で持ちます。原点から遠い位置は Mesh に焼き込まず、Logical Transform の位置で置いてください。
- **とても大きな面や、とても長い物は、分割が要ることがあります。** 詳しくは [できないこと](/ja/omni/docs/overview/limitations/) と [既知の問題](/ja/omni/docs/support/knownissues/) を見てください。

## 関連

- [解決する問題](/ja/omni/docs/overview/problems/)
- [放射対数レンダリングを直感で理解する](/ja/omni/docs/overview/radial-log-rendering/)
- [技術仕様: 数の表し方](/ja/omni/docs/technical/logical-numbers/)
- [Logical Transform](/ja/omni/docs/user-guide/logical-transform/)

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

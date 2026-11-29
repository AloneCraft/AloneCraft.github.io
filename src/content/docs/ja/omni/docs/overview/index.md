---
title: Omni とは
editUrl: false
description: Omni は、陽子ほどの小ささから宇宙の大きさまでを、1 つの空間と 1 台のカメラで描く Unity のアセットです。何をする製品か、読者の立場ごとの入口を 1 ページで紹介します。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a></nav>

Omni は、とても小さな物から宇宙ほど大きな物までを、**1 つの空間と 1 台のカメラで描く** Unity のアセットです。陽子ほどの物と銀河を同じ Scene に置き、同じ画面で見られます。

![陽子から観測可能な宇宙までを、1 本の対数の物差しに並べた図。目盛りは 10 の何乗メートルかを表す。1 台のカメラの視野が、すべての大きさを含んでいる。](/omni/docs/shared/Diagrams/one-camera-all-scales.svg)

*図は、物の大きさを 10 の何乗メートルかで並べたものです(模式図)。*

## 何を解決するのか

Unity は、物の位置を `float` という数で持ちます。有効な桁数が 7 桁ほどなので、原点(世界の中心)から離れるほど、位置の細かさが粗くなります。カメラにも、近くと遠くを同時に描けない決まりがあります。

Omni は、この 2 つの困りごとを別々の方法で解きます。

| 困りごと | Omni の方法 |
| --- | --- |
| 遠くへ行くと、物の位置がずれたり震えたりする | 位置を、桁の多い数(192 bit の固定小数点)で持つ。画面に出す直前にだけ、Unity が扱える数へ変える |
| 近くと遠くを同時に描けない | 目からの距離を対数で縮めて描く。向きは変えないので、見た目の形は保たれる |

詳しくは [解決する問題](/ja/omni/docs/overview/problems/) と [放射対数レンダリングを直感で理解する](/ja/omni/docs/overview/radial-log-rendering/) を読んでください。

## 手に入るもの

- **Omni 本体**。位置を高い精度で持つ仕組み、対数で描く仕組み、Unity の Material と Shader を対数で描けるように変える道具(Omni Manager)が入っています。
- **使い方の見本**(Quick Start)と、**デモ**(地球から月へ、太陽系、陽子から宇宙まで、など)。
- 実験的な部品(正式にはサポートしません)。

何がどの配布物に入っているかは [配布物の構成](/ja/omni/docs/overview/packages/) にあります。

## 向いていること、向いていないこと

向いているのは、宇宙や惑星、大きさの違いそのものを見せる作品です。モバイルや 2D、Deferred の Renderer は使えません。そのほか、購入の前に知っておいてほしい制限は [できないこと](/ja/omni/docs/overview/limitations/) にまとめています。

Omni 0.1 の対応環境は、Unity 6000.6 と URP 17.6 です。描画先は、Windows(Direct3D 12)と Web(WebGPU)で確かめています。詳しくは [対応環境](/ja/omni/docs/overview/requirements/) を見てください。

## 読む順序

| あなたは | 読むページ |
| --- | --- |
| 購入を検討している | [Unity 標準の描画との違い](/ja/omni/docs/overview/standard-vs-omni/)、[使いみち](/ja/omni/docs/overview/use-cases/)、[デモの紹介](/ja/omni/docs/overview/demos/)、[できないこと](/ja/omni/docs/overview/limitations/) |
| 初めて使う | [クイックスタート](/ja/omni/docs/quick-start/) |
| ふだんの作業のやり方を知りたい | [ユーザーガイド](/ja/omni/docs/user-guide/) |
| 作品を作る | [応用ガイド](/ja/omni/docs/advanced/) |
| プログラムやシェーダーを書く | [開発者ガイド](/ja/omni/docs/developer/) |
| 仕組みを正確に知りたい | [技術仕様](/ja/omni/docs/technical/) |
| 困ったとき | [サポート](/ja/omni/docs/support/) |

## 関連

- [解決する問題](/ja/omni/docs/overview/problems/)
- [Unity 標準の描画との違い](/ja/omni/docs/overview/standard-vs-omni/)
- [対応環境](/ja/omni/docs/overview/requirements/)
- [できないこと](/ja/omni/docs/overview/limitations/)

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

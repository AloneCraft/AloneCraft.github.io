---
title: 対応環境
editUrl: false
description: Omni 0.1 を使うために必要な Unity、URP、Graphics API、ビルド対象の要点です。詳しい表は、サポートの対応表にあります。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/overview/">製品紹介</a></nav>

Omni 0.1 が対象にする環境の要点です。詳しい表は、[対応表](/ja/omni/docs/support/compatibility/) にあります。数字は、対応表と同じ元から取っています。

## 要点

- **Unity 6000.6 と URP 17.6** が対象です。
- 描画先は、**Windows(Direct3D 12)と Web(WebGPU)** で確かめています。
- **スマートフォン(Android、iOS)は未対応**です。
- **Forward と Forward+ だけ**に対応します。Deferred は未対応です。
- Unity 7.0(URP 17.7)は未対応です。

## Unity とパッケージの版

| 項目 | 版 |
| --- | --- |
| Unity(最低) | 6000.6.0f1 |
| Unity(開発と検証に使っている版) | 6000.6.8f1 |
| Universal RP | 17.6.0 |
| Shader Graph、Visual Effect Graph | 17.6.0 |
| Input System | 1.20.1(依存は 1.20.0 以上) |
| Timeline、Cinemachine | 6.6.0 |

URP、Input System、Timeline、Visual Effect Graph、Cinemachine、uGUI などは、Omni 本体の依存として、Package Manager が入れます。Entities と Entities Graphics は任意です。

最低の版(6000.6.0f1)は、導入できる最低の版です。すべての機能を、この版で確かめたという意味ではありません。確かめたのは、6000.6.8f1 の組み合わせです。

### 新しい版について

Omni は、URP のシェーダーのソースを書き換えて、対数版を作ります。確かめた版より新しい Unity や URP では、書き換えの位置が合わず、変換が止まることがあります。

対応範囲の外の版に Omni を入れると、Editor の起動時と、対数への切り替えの直前に、警告が出ます。警告は、変換を止めません。

## ビルド対象と Graphics API

対数描画のシェーダーは、Shader Model 4.5 を必要とします。

| ビルド対象 | 状態 |
| --- | --- |
| Windows(Direct3D 12) | 対応 |
| Web(WebGPU だけ) | 対応(デモで確かめた)。Auto Graphics API を外し、WebGL 2 を一覧から外す |
| Windows(Direct3D 11)、macOS(Metal)、Linux、コンソール | 未検証(ビルドは止めない) |
| Android、iOS、tvOS、visionOS | 未対応(ビルドが止まる) |
| WebGL 2、OpenGL ES 3.0、macOS の OpenGL | 未対応(ビルドが止まる) |

Editor は、Windows で確かめています。ほかの OS の Editor の確認結果は、この文書にはありません。

## Rendering Path

| Rendering Path | 状態 |
| --- | --- |
| Forward | 対応(点光源とスポットライトの扱いに制限があります) |
| Forward+ | 対応 |
| Deferred、Deferred+ | 未対応(ビルドが止まる) |

## 次に読むもの

- [対応表](/ja/omni/docs/support/compatibility/)(版ごと、ビルド対象ごとの表)
- [できないこと](/ja/omni/docs/overview/limitations/)
- [既知の問題](/ja/omni/docs/support/knownissues/)

## 関連

- [Omni とは](/ja/omni/docs/overview/)
- [配布物の構成](/ja/omni/docs/overview/packages/)
- [クイックスタート: 環境の確認](/ja/omni/docs/quick-start/check-environment/)

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

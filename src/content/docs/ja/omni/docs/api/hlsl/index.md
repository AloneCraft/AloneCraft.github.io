---
title: HLSL API
editUrl: false
description: 公開の include ファイルと HLSL の関数の一覧。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/api/">API リファレンス</a></nav>

Omni の公開の include は `Assets/Omni/Core/Runtime/Sharders` にあります(パッケージとして入れた場合は、パッケージの `Runtime/Sharders`)。

関数のシグネチャと定義ファイルは、ソースコードから自動で作っています。座標の空間は、**写像前(論理空間)**と**写像後(描画空間)**を必ず区別して読んでください。2 つを混ぜると、正しい位置や深度になりません。

使い方は、開発者ガイドの [HLSL の関数を使う](/ja/omni/docs/developer/hlsl-functions/) にあります。

<!-- BEGIN GENERATED:api-index (自動生成。手で直さない) -->
| ページ | 説明 |
| --- | --- |
| [include ファイル](/ja/omni/docs/api/hlsl/includes/) | Assets/Omni/Runtime/Sharders の公開の include ファイルと、どれをどこで使うかです。 |
| [写像の関数(RadialWarp.hlsl)](/ja/omni/docs/api/hlsl/radial-warp/) | Radial の写像の式を置いた、シェーダーの共通 include(RadialWarp.hlsl)の関数です。 |
<!-- END GENERATED:api-index -->

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

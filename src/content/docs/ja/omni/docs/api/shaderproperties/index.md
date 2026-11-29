---
title: Shader Properties
editUrl: false
description: Omni が配るグローバルのプロパティと、Omni のシェーダーが持つプロパティの一覧。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/api/">API リファレンス</a></nav>

シェーダーのプロパティは 2 種類あります。

- **グローバルのプロパティ**: Omni がカメラごとに配る値です。利用者が設定するものではありません。独自のシェーダーが読むときに使います。
- **シェーダーのプロパティ**: Omni のシェーダーを使う Material の Inspector に出る値です。

名前、型、既定値は、ソースコードから自動で作っています。

<!-- BEGIN GENERATED:api-index (自動生成。手で直さない) -->
| ページ | 説明 |
| --- | --- |
| [グローバルのプロパティ](/ja/omni/docs/api/shaderproperties/globals/) | Radial の Shader が読むカメラの packet、Radial への対応を表すプロパティ、include の動きを変える define です。 |
| [Omni/RadialGlobalLit のプロパティ](/ja/omni/docs/api/shaderproperties/radial-global-lit/) | URP の Lit と同じ意味のプロパティと、Omni が内部で設定する `_RadialGlobal_*` の一覧です。 |
<!-- END GENERATED:api-index -->

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

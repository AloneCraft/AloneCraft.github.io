---
title: インストール
editUrl: false
description: 標準カメラで始めるための本体と Quick Start の導入、Timeline の更新、大型デモの追加。
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/quick-start/">クイックスタート</a></nav>

## 本体と比較シーン

1. URP プロジェクトの Package Manager を開き、`+ > Add package from tarball...` から `Omni-<version>.tgz` を選びます。
2. コンパイルが終わったら `In Project > Omni > Samples` で `Quick Start` を取り込みます。
3. `Assets/Samples/Omni/<version>/Quick Start/QuickStart.unity` を開きます。[サンプルの Scene を開く](/ja/omni/docs/quick-start/sample-scene/)で標準描画と対数描画を比較します。

## 任意の連携

標準の Unity Camera で開始できます。Observer の Cinemachine 連携を使う場合は Unity Cinemachine を追加します。Editor が Cinemachine Observer の Prefab を Samples へ取り込みます。高精度座標のトラックを使う場合は、同じ版の `Omni.Timeline-<version>.tgz` を追加します。Unity Timeline はこの拡張の依存です。

旧版の Timeline 資産があるプロジェクトでは、Editor を閉じ、Packages フォルダに新しい Core と Timeline の両方の tarball を用意します。`Packages/manifest.json` の `dependencies` に `com.alonecraft.omni.timeline` とその `file:Omni.Timeline-<version>.tgz` を追加し、Core の参照も同じ版に更新してから再度開きます。これで Unity は両者を一度に解決します。元のシーンと Timeline を開いてバインドとキーを確認してください。

## 大型デモ

大型 Samples は別配布の `Omni-Demos-<version>.unitypackage` です。先に同じ版の Core、Omni Timeline、Experimental を導入し、デモが使用する Cinemachine を追加します。`Assets > Import Package > Custom Package...` から取り込み、`Assets/Samples/Omni/<version>/Demos` のシーンを開きます。

[配布物の構成](/ja/omni/docs/overview/packages/) · [動作環境](/ja/omni/docs/quick-start/check-environment/) · [初期設定](/ja/omni/docs/quick-start/initial-setup/)

---
title: チュートリアルの一覧と実現できる範囲
editUrl: false
description: 応用ガイドの 12 のチュートリアルを、本体だけでできるもの、デモを教材にするもの、実験的機能が要るもの、検証中のものに分けた一覧。各チュートリアルで何が実現できるかを、先に確かめられる。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a></nav>

応用ガイドは、ゲームやシミュレーションを作る人に向けた、12 のチュートリアルです。各ページは、完成イメージ、前提、手順、設定の理由、結果、注意の順に書いてあります。

どのチュートリアルも、先頭に「実現できる範囲」があります。読む前に、次の表で、自分の環境で試せるかを確かめます。

## 実現できる範囲の 4 つの区分

| 区分 | 意味 |
| --- | --- |
| 本体だけでできる | Omni 本体(`com.omni.rendering`)の機能だけで、手順を試せる |
| デモを教材にする | Omni のデモの作りを説明し、その考え方を、本体だけで小さく作る。デモの中の部品は、デモ専用で、公開 API ではない |
| 実験的機能が要る | 実験的機能のパッケージ(`com.omni.rendering.experimental`)が要る。**実験的機能は、正式にはサポートしません** |
| 検証中 | 実装を調べて分かったことだけを書く。実機で確かめていないことは「未検証」と書く |

実験的機能は、API と挙動が変わることがあります。不具合の修正や、版をまたいだ互換は約束しません。入れ方は[実験的機能](/ja/omni/docs/user-guide/experimental-features/)を見ます。

デモは、別の配布物 `Omni.Demo-<版>.zip`(Unity プロジェクト)に入っています。デモは標準レンダリングの状態で配布しているので、Scene を開いたら、Omni Manager で対数レンダリングへ切り替えます([対数レンダリングへ切り替える](/ja/omni/docs/quick-start/switch-to-radial/))。

## 一覧

### 本体だけでできる

| チュートリアル | 何を作るか |
| --- | --- |
| [天文学的な距離を扱う](/ja/omni/docs/advanced/astronomical-distances/) | 光年や天文単位の距離を、Inspector とコードで正確に入れる |
| [巨大な物体と微小な物体を共存させる](/ja/omni/docs/advanced/giant-and-tiny/) | 30 nm の形と 1 m の球を、同じ画面に出す。論理 Near と View Scale の関係 |
| [大規模なワールドを作る](/ja/omni/docs/advanced/large-world/) | 原点から 1,000 万 m 離れても、形が保たれる部屋を組む。Logical Transform の階層の規則 |
| [既存のプロジェクトを Omni に移す](/ja/omni/docs/advanced/migrate-existing-project/) | 既存の URP プロジェクトへ Omni を入れ、対数レンダリングへ切り替える。つまずきやすい点 |

### デモを教材にする

| チュートリアル | 教材のデモ | 補足 |
| --- | --- | --- |
| [地球から月まで移動する](/ja/omni/docs/advanced/earth-to-moon/) | EarthToMoon | このページの手順は、球だけで組むので、本体だけで試せる。デモの地面は、実験的機能の VirtualGeometry を使う |
| [土星の環を通り抜ける](/ja/omni/docs/advanced/saturn-rings/) | SolarSystem | 遠景の輪は、本体だけで作れる。近景の氷の岩は、実験的機能の VirtualGeometry を使うデモ専用の部品 |
| [恒星の大きさを比べる](/ja/omni/docs/advanced/star-size-comparison/) | CosmicScale | このページの手順は、球だけで組むので、本体だけで試せる |
| [日食を再現する](/ja/omni/docs/advanced/solar-eclipse/) | SolarSystem | 日食の影の計算は、デモ専用のシェーダー。手順は、デモの日時を合わせて見る |

### 実験的機能が要る

実験的機能は、正式にはサポートしません。

| チュートリアル | 使う実験的機能 |
| --- | --- |
| [軌道から地表まで連続して降りる](/ja/omni/docs/advanced/orbit-to-surface/) | VirtualGeometry、Streaming(Moon デモ) |
| [惑星規模の地形を作る](/ja/omni/docs/advanced/planet-scale-terrain/) | VirtualGeometry |
| [手続き生成と連携する](/ja/omni/docs/advanced/procedural-generation/) | PcgWfc、VirtualObject(VoidMegastructure デモ) |

### 検証中

| チュートリアル | 状態 |
| --- | --- |
| [LOD と連携する](/ja/omni/docs/advanced/lod/) | 実装を読んで、LODGroup の切り替えに、写像前の距離が使われると読めるところまで。実機での測定は未検証。実験的機能の VirtualObject は、別枠で紹介している |

## 読む順番の目安

初めての人は、本体だけでできるものから読みます。

1. [天文学的な距離を扱う](/ja/omni/docs/advanced/astronomical-distances/): 距離の入れ方を知る。
2. [巨大な物体と微小な物体を共存させる](/ja/omni/docs/advanced/giant-and-tiny/): 論理 Near と View Scale を知る。
3. [大規模なワールドを作る](/ja/omni/docs/advanced/large-world/): 階層の規則と、避ける組み方を知る。
4. [既存のプロジェクトを Omni に移す](/ja/omni/docs/advanced/migrate-existing-project/): 自分のプロジェクトで試す。
5. デモを教材にするチュートリアルで、作りの考え方を学ぶ。

## このページの区分の決め方

区分は、各ページの検証の結果に合わせています。実験的機能が要る手順を、本体だけでできるとは書きません。確かめていないことは、確かめていないと書きます。

各ページの状態は、下書き(`draft`)です。手順の記述を、実装と 1 つずつ突き合わせて、検証済みにするまでは、下書きとして扱ってください。画面の画像と動画は、準備中です。

## 関連

- [応用ガイド](/ja/omni/docs/)
- [ユーザーガイド](/ja/omni/docs/user-guide/)
- [開発者ガイド](/ja/omni/docs/developer/)
- [デモの紹介](/ja/omni/docs/overview/demos/)
- [実験的機能](/ja/omni/docs/user-guide/experimental-features/)

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

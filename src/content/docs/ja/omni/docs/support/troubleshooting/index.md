---
title: トラブルシューティング
editUrl: false
description: 症状から原因へたどる診断の流れ(何も映らない、斜線が出る、光が当たらない、ビルドが止まる、など)と、各症状のページへの案内。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/support/">サポート</a></nav>

困ったときは、このページから入ります。**症状を見て、読むページを選びます。** 各ページには、症状ごとに、原因、確かめ方、直し方があります。

標準の Unity でも同じ挙動のものは、Omni 側では直しません。そのため、回避の方法を書いています。

## 診断の流れ

次の図は、上から順に、当てはまる質問を探す流れです。

![症状から読むページを選ぶ流れ。質問 1 から 4 のどれかに「はい」なら、行き先 A から D のページへ。すべて「いいえ」なら、行き先 E へ。](/omni/docs/shared/Diagrams/troubleshooting-flow.svg)

質問は、番号の順に見ます。「はい」なら、右の行き先のページを読みます。「いいえ」なら、下の質問へ進みます。

| 番号 | 質問 | 行き先 |
| --- | --- | --- |
| 1 | 何も映らない。または、黄色と黒の斜線(赤い X)が出る。Material を変えても、見た目が変わらない。SpeedTree が一括描画に載らない | A: [表示されない・変わらない](/ja/omni/docs/support/troubleshooting/not-visible/) |
| 2 | 点光源やスポットライトが当たらない。Light Probe の明るさが標準と違う。大きな面が近くの物を覆う。巨大な球が角ばる | B: [描画と照明の症状](/ja/omni/docs/support/troubleshooting/rendering-and-lighting/) |
| 3 | ビルドが止まる。対応していない環境で使っている。2D(Sprite など)が対数にならない。DOTS や Entities Graphics を使うと切替が止まる | C: [ビルドと環境の症状](/ja/omni/docs/support/troubleshooting/build-and-platform/) |
| 4 | 「対数」を選んだのに、保存したら標準に戻る。切り替えた直後の最初の Play が止まる。Play せずにキーが効かない。検証 Hub で Unsupported が多い | D: [操作と状態の症状](/ja/omni/docs/support/troubleshooting/operation-and-state/) |
| どれでもない | 症状が、上のどれにも当てはまらない | E: [不具合を報告する](/ja/omni/docs/support/troubleshooting/report-an-issue/) |

ビルドが止まる症状は、2 つのページにあります。Deferred／Deferred+ の Renderer が原因のときは、B のページに書いてあります。対応していないプラットフォームが原因のときは、C のページです。

## 最初に確かめる 4 つ

症状のページを読む前に、次の 4 つを確かめると、原因が見つかりやすくなります。

1. **Omni Manager の通知パネル**に、警告が出ていないか。対応範囲の外の Unity・URP の警告、変換できない Material の警告などが、ここに出ます。
2. **Console** に、`[Omni]` や `[OmniShaderGen]` で始まる行が出ていないか。変換が止まったときの理由が、ここに出ます。
3. **標準レンダリングへ戻すと**、見え方が元に戻るか。Omni Manager で「標準レンダリング」を選んで適用します。戻れば、対数への切替に関わる症状です。戻らなければ、Omni とは別の原因かもしれません。
4. **対応環境の中**か。Unity、URP、Graphics API、プラットフォームを、[対応表](/ja/omni/docs/support/compatibility/) で確かめます。

## まだ直っていない不具合

原因が分かっていて、まだ直していない不具合(とても長い物の奥行き、巨大な球の形など)は、[既知の問題](/ja/omni/docs/support/knownissues/) にあります。

## 直らないとき

症状のページを読んでも直らないときは、[不具合を報告する](/ja/omni/docs/support/troubleshooting/report-an-issue/) へ進みます。描画の不具合は、比較画像と環境情報つきで撮影し、独立したプロジェクトで確かめて、提出できます。

## 関連

- [表示されない・変わらない](/ja/omni/docs/support/troubleshooting/not-visible/)
- [描画と照明の症状](/ja/omni/docs/support/troubleshooting/rendering-and-lighting/)
- [操作と状態の症状](/ja/omni/docs/support/troubleshooting/operation-and-state/)
- [ビルドと環境の症状](/ja/omni/docs/support/troubleshooting/build-and-platform/)
- [不具合を報告する](/ja/omni/docs/support/troubleshooting/report-an-issue/)
- [既知の問題](/ja/omni/docs/support/knownissues/)
- [対応表](/ja/omni/docs/support/compatibility/)
- [移行ガイド](/ja/omni/docs/support/migration/)

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

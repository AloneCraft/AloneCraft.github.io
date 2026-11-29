---
title: 変更履歴
editUrl: false
description: Omni の版ごとの変更の一覧。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/support/">サポート</a></nav>

Omni の版ごとの変更です。このページは、リポジトリの `CHANGELOG.md` から自動で作っています(本文は英語です)。

版を上げるときの手順は [移行ガイド](/ja/omni/docs/support/migration/) にあります。

<!-- BEGIN GENERATED:changelog (自動生成。手で直さない) -->
## [Unreleased]

- Omni Core: `ExternalDrawPaths.Register` lets render paths outside the collected Renderers (for example GPU-driven custom draws) join the per-camera preparation without writing their own camera packet.

## [0.1.0]

First public release.

- Omni Core (`com.omni.rendering`): Logical coordinates (fixed-point position, rotation and scale), the Radial (logarithmic) projection for the Scene View, Game View and Player, Scene BRG batching, the shader and material converter, the Omni Manager, and the Verification Hub.
- Omni Samples (`com.omni.rendering.samples`): Quick Start.
- Omni Demo project: EarthToMoon, SolarSystem and CosmicScale (a Unity project that installs the Core package from the bundled tarball).
- Requires Unity 6000.6 (URP 17.6, Input System 1.20, Timeline, VFX Graph, Cinemachine, Unity.Mathematics).
- Newer Unity or URP / Shader Graph / VFX Graph versions than the conversion rules were verified for (for example Unity 7.0 with URP 17.7) are not supported yet. Omni warns about them at editor start (once per version combination), in the Omni Manager notice panel, and before a switch to Radial; when a conversion fails on such a version, the failure detail now says the installed version is newer than the verified range.
- License: Omni is proprietary software under the Omni Commercial License (`LICENSE.md`, included in each package).
<!-- END GENERATED:changelog -->

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

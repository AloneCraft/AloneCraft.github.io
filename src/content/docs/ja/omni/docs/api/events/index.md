---
title: イベントとコールバック
editUrl: false
description: 公開 API のイベントと、コールバックを受け取るメンバーの一覧。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/api/">API リファレンス</a></nav>

公開 API のうち、イベントと、コールバックを受け取るメンバーの一覧です。一覧は、公開 API の定義から自動で作っています。

呼ばれるタイミングとスレッドは、それぞれの型のページに書きます。

<!-- BEGIN GENERATED:api-index (自動生成。手で直さない) -->
| 持ち主 | メンバー | 種類 | シグネチャ |
| --- | --- | --- | --- |
| [RadialCameraToggle](/ja/omni/docs/api/csharp/runtime/components/radial-camera-toggle/) | [RadialEnabledChanged](/ja/omni/docs/api/csharp/runtime/components/radial-camera-toggle/#radialenabledchanged) | イベント | `public event Action<bool> RadialEnabledChanged` |
| [OmniLightProbeSpace](/ja/omni/docs/api/csharp/runtime/lighting/omni-light-probe-space/) | [LightProbeSpaceChanged](/ja/omni/docs/api/csharp/runtime/lighting/omni-light-probe-space/#lightprobespacechanged) | イベント | `public static event Action LightProbeSpaceChanged` |
| [ExternalDrawPaths](/ja/omni/docs/api/csharp/runtime/rendering/external-draw-paths/) | [Register](/ja/omni/docs/api/csharp/runtime/rendering/external-draw-paths/#register) | コールバック | `public static ExternalDrawRegistration Register(in ExternalDrawSettings settings, Action<ExternalDrawContext> draw)` |
| [ExternalDrawPaths](/ja/omni/docs/api/csharp/runtime/rendering/external-draw-paths/) | [Register](/ja/omni/docs/api/csharp/runtime/rendering/external-draw-paths/#register) | コールバック | `public static IDisposable Register(Func<ExternalDrawRequirements> provider)` |
| [OmniCustomShaderConversionConfirmations](/ja/omni/docs/api/csharp/editor/conversion/omni-custom-shader-conversion-confirmations/) | [Changed](/ja/omni/docs/api/csharp/editor/conversion/omni-custom-shader-conversion-confirmations/#changed) | イベント | `public static event Action Changed` |
| [OmniRadialGraphWarningAcknowledgements](/ja/omni/docs/api/csharp/editor/conversion/omni-radial-graph-warning-acknowledgements/) | [Changed](/ja/omni/docs/api/csharp/editor/conversion/omni-radial-graph-warning-acknowledgements/#changed) | イベント | `public static event Action Changed` |
<!-- END GENERATED:api-index -->

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

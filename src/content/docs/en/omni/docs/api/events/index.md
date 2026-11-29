---
title: Events and callbacks
editUrl: false
description: The events of the public API and the members that take callbacks.
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/api/">API Reference</a></nav>

This lists the events of the public API and the members that take callbacks. The list is generated from the public API definition.

When and on which thread each one is called is described on the page of its type.

<!-- BEGIN GENERATED:api-index (generated; do not edit) -->
| Owner | Member | Kind | Signature |
| --- | --- | --- | --- |
| [RadialCameraToggle](/en/omni/docs/api/csharp/runtime/components/radial-camera-toggle/) | [RadialEnabledChanged](/en/omni/docs/api/csharp/runtime/components/radial-camera-toggle/#radialenabledchanged) | Event | `public event Action<bool> RadialEnabledChanged` |
| [OmniLightProbeSpace](/en/omni/docs/api/csharp/runtime/lighting/omni-light-probe-space/) | [LightProbeSpaceChanged](/en/omni/docs/api/csharp/runtime/lighting/omni-light-probe-space/#lightprobespacechanged) | Event | `public static event Action LightProbeSpaceChanged` |
| [ExternalDrawPaths](/en/omni/docs/api/csharp/runtime/rendering/external-draw-paths/) | [Register](/en/omni/docs/api/csharp/runtime/rendering/external-draw-paths/#register) | Callback | `public static ExternalDrawRegistration Register(in ExternalDrawSettings settings, Action<ExternalDrawContext> draw)` |
| [ExternalDrawPaths](/en/omni/docs/api/csharp/runtime/rendering/external-draw-paths/) | [Register](/en/omni/docs/api/csharp/runtime/rendering/external-draw-paths/#register) | Callback | `public static IDisposable Register(Func<ExternalDrawRequirements> provider)` |
| [OmniCustomShaderConversionConfirmations](/en/omni/docs/api/csharp/editor/conversion/omni-custom-shader-conversion-confirmations/) | [Changed](/en/omni/docs/api/csharp/editor/conversion/omni-custom-shader-conversion-confirmations/#changed) | Event | `public static event Action Changed` |
| [OmniRadialGraphWarningAcknowledgements](/en/omni/docs/api/csharp/editor/conversion/omni-radial-graph-warning-acknowledgements/) | [Changed](/en/omni/docs/api/csharp/editor/conversion/omni-radial-graph-warning-acknowledgements/#changed) | Event | `public static event Action Changed` |
<!-- END GENERATED:api-index -->

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

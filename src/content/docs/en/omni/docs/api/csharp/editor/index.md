---
title: C# Editor API
editUrl: false
description: The list of public editor types.
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/api/">API Reference</a></nav>

These are the public types available only inside the Unity Editor. Use them from build scripts and from your own editor extensions. The per-category lists are generated from the source code.

For how the scope is decided, see [How to read the API reference](/en/omni/docs/api/).

<!-- BEGIN GENERATED:api-index (generated; do not edit) -->
### Build

| Type | Kind | Description |
| --- | --- | --- |
| [OmniRadialBuildPreparation](/en/omni/docs/api/csharp/editor/build/omni-radial-build-preparation/) | Class | The Editor entry point that regenerates and aligns the logarithmic versions of the standard URP Shaders before a Player build that needs them. |

### Settings

| Type | Kind | Description |
| --- | --- | --- |
| [OmniRenderingModeSettings](/en/omni/docs/api/csharp/editor/settings/omni-rendering-mode-settings/) | Class | An Editor static class that records in the project the rendering mode (logarithmic or standard) chosen with the Omni Manager switch. |
| [OmniRenderingModeSettings.RenderingMode](/en/omni/docs/api/csharp/editor/settings/omni-rendering-mode-settings-rendering-mode/) | Enum | The enum that holds the rendering mode recorded in the project: unset, standard, or logarithmic. |

### Lighting setup

| Type | Kind | Description |
| --- | --- | --- |
| [OmniLightProbeSpaceAuthoring](/en/omni/docs/api/csharp/editor/lighting/omni-light-probe-space-authoring/) | Class | An Editor static class that sets up the Light Probe space on a display root in one step. |
| [OmniAdaptiveProbeVolumeSpaceAuthoring](/en/omni/docs/api/csharp/editor/lighting/omni-adaptive-probe-volume-space-authoring/) | Class | An Editor static class that sets up the URP APV (Adaptive Probe Volume) worldOffset and the Light Probe space on a display root in one step. |

### Shader conversion

| Type | Kind | Description |
| --- | --- | --- |
| [OmniRadialShaderSubstitutes](/en/omni/docs/api/csharp/editor/conversion/omni-radial-shader-substitutes/) | Class | A table (Asset) that registers a URP Shader to use in place of a Shader that Omni cannot convert. |
| [OmniCustomShaderConversionConfirmations](/en/omni/docs/api/csharp/editor/conversion/omni-custom-shader-conversion-confirmations/) | Class | A table (Asset) that records custom Shader AI conversions you marked as confirmed, and machine-check detections you approved as false alarms. |
| [OmniRadialGraphWarningAcknowledgements](/en/omni/docs/api/csharp/editor/conversion/omni-radial-graph-warning-acknowledgements/) | Class | A table (Asset) that records Shader Graphs with a view-direction warning that you checked and marked as acknowledged. |

### Issue reporting

| Type | Kind | Description |
| --- | --- | --- |
| [OmniIssueReport](/en/omni/docs/api/csharp/editor/issue-reporting/omni-issue-report/) | Class | The Editor entry point that gathers a rendering issue report (standard and logarithmic comparison images, environment, anonymous diagnostics) locally. |
<!-- END GENERATED:api-index -->

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

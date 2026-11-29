---
title: HLSL API
editUrl: false
description: The list of public include files and HLSL functions.
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/api/">API Reference</a></nav>

Omni's public include files are in `Assets/Omni/Core/Runtime/Sharders` (in `Runtime/Sharders` of the package when installed as a package).

Function signatures and source files are generated from the source code. Always distinguish **unmapped (logical space)** from **mapped (render space)** coordinates. Mixing the two gives wrong positions and depth.

For usage, see [Using the HLSL functions](/en/omni/docs/developer/hlsl-functions/) in the Developer Guide.

<!-- BEGIN GENERATED:api-index (generated; do not edit) -->
| Page | Description |
| --- | --- |
| [Include files](/en/omni/docs/api/hlsl/includes/) | The public include files in Assets/Omni/Runtime/Sharders, and which one to use where. |
| [Mapping functions (RadialWarp.hlsl)](/en/omni/docs/api/hlsl/radial-warp/) | Functions in the shared shader include (RadialWarp.hlsl) that hold the Radial mapping formulas. |
<!-- END GENERATED:api-index -->

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

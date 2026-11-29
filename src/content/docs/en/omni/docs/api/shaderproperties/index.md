---
title: Shader properties
editUrl: false
description: The global properties Omni distributes and the properties of Omni's shaders.
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/api/">API Reference</a></nav>

There are two kinds of shader properties.

- **Global properties**: values Omni distributes per camera. Users do not set them; your own shaders read them.
- **Shader properties**: values shown in the Inspector of materials that use Omni's shaders.

Names, types and default values are generated from the source code.

<!-- BEGIN GENERATED:api-index (generated; do not edit) -->
| Page | Description |
| --- | --- |
| [Global properties](/en/omni/docs/api/shaderproperties/globals/) | The camera packet read by Radial shaders, the property that marks Radial support, and the defines that change include behavior. |
| [Properties of Omni/RadialGlobalLit](/en/omni/docs/api/shaderproperties/radial-global-lit/) | Properties that mean the same as in URP Lit, plus the `_RadialGlobal_*` properties Omni sets internally. |
<!-- END GENERATED:api-index -->

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

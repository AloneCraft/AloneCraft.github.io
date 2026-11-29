---
title: How to use this guide
editUrl: false
description: "How to read the developer guide: the scope of the official public API, the conventions used in code examples, how experimental APIs are treated, and a list of the pages."
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a></nav>

The developer guide gives procedures and code examples for using Omni from C# and from shaders. For the exact specification of each type and member, check the [API reference](/en/omni/docs/api/).

## The scope of the official public API

In this guide, the public API means only the types and members listed in the API reference.

- A member marked C# `public` is not part of the public API if it is public only for internal reasons. It may change without notice.
- A member is listed if it meets any one of these three criteria: it is described as an API in the user documentation; it appears in the Add Component menu or the Create menu; or it is needed as an argument or return value of a public API.

## How to read the code examples

- The code examples use only the public API.
- Type names are written from the namespace, as in `Omni.Logical.Transform`.
- To add a Logical Transform from code, do not call `AddComponent` directly. Use `Omni.Logical.Transform.AddTo(gameObject)`. With `AddComponent`, if the parent has no Logical Transform, the Editor can show a confirmation dialog and stop. `AddTo` adds the missing parents in order, starting from the root.

## Experimental APIs

- A type that the API reference marks as "This is an experimental API" may change its name, arguments, or behavior.
- Code that uses experimental features may need to be rewritten in a future version.

## List of pages

### Use from C#

- [Control Omni from C#](/en/omni/docs/developer/csharp-control/)
- [Using the runtime API](/en/omni/docs/developer/runtime-api/)
- [Using the editor API](/en/omni/docs/developer/editor-api/)
- [Working with logical and render coordinates](/en/omni/docs/developer/logical-and-render-coordinates/)

### Shaders

- [Make your own shaders work](/en/omni/docs/developer/custom-shaders/)
- [Ask an AI to convert a shader](/en/omni/docs/developer/ai-shader-conversion/)
- [Using the HLSL functions](/en/omni/docs/developer/hlsl-functions/)
- [Working with Shader Graph](/en/omni/docs/developer/shader-graph/)
- [Using the shader conversion and injection system](/en/omni/docs/developer/shader-injection/)

### Connect to drawing and other systems

- [Connect your own GPU-driven drawing](/en/omni/docs/developer/external-draw-paths/)
- [Integrate with an existing rendering setup](/en/omni/docs/developer/renderer-features/)
- [Connect procedural terrain generation](/en/omni/docs/developer/procedural-terrain/) (experimental)
- [Working with physics](/en/omni/docs/developer/physics/) (under verification)
- [Working with ECS (DOTS)](/en/omni/docs/developer/ecs/) (not supported)
- [Working with third-party assets](/en/omni/docs/developer/third-party-assets/)
- [Using the Sequencer from code](/en/omni/docs/developer/sequencer-api/)
- [Build your own editor extensions](/en/omni/docs/developer/editor-extensions/) (under verification)

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

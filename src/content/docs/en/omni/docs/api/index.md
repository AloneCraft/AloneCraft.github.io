---
title: How to read the API reference
editUrl: false
description: The scope of the API Reference (what counts as official public API), how to read the pages, and the list of categories.
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a></nav>

The API Reference is for checking the exact specification of Omni's public interfaces. To learn how to use them, read the [Developer Guide](/en/omni/docs/developer/).

## Scope of the public API

**Only the types and members listed here are Omni's official public API.**

The Omni source contains types and members that are `public` in C# only for internal reasons. They are not public API and may change without notice. Something is listed here when:

1. it is described as API in the user documentation, or
2. it appears in Add Component or in the Create menu (a part users handle directly), or
3. it is needed as a parameter or return type of the above.

When only part of a type is public API, its page says "Only some members of this type are official public API".

## How the pages are produced

- Types, members, signatures, attributes, default values and source files are generated from the source code. They are not edited by hand.
- The descriptions are written separately and merged into the pages. Members without a description yet show "(No description yet.)".
- Types marked "Experimental API" may change their names, parameters and behavior.

## Categories

| Category | Content |
| --- | --- |
| [C# Runtime API](/en/omni/docs/api/csharp/runtime/) | Runtime types (components, Logical types, units, rendering integration and more) |
| [C# Editor API](/en/omni/docs/api/csharp/editor/) | Editor types (build, settings, shader conversion, issue reporting) |
| [HLSL API](/en/omni/docs/api/hlsl/) | Public include files and functions |
| [Shader properties](/en/omni/docs/api/shaderproperties/) | Global properties and the properties of Omni's shaders |
| [Shader keywords and defines](/en/omni/docs/api/shaderkeywords/) | Keywords and public defines |
| [Shader Graph API](/en/omni/docs/api/shadergraph/) | Custom Function entry points |
| [Shader injection API](/en/omni/docs/api/shaderinjection/) | Directives the converter understands and registration assets |
| [Events and callbacks](/en/omni/docs/api/events/) | The events and callbacks of the public API |
| [Configuration reference](/en/omni/docs/api/configuration/) | Inspector fields, files created in your project, menus |

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

---
title: What is in the box
editUrl: false
description: This page explains, in a table, the four Omni distributions (the Omni package, Samples, Experimental, and the demo project) and which of them are officially supported.
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/overview/">Overview</a></nav>

Omni is distributed as four separate packages. **Only the Omni package is officially supported.** The experimental parts are in a separate package, and this page states clearly that they are not officially supported.

![The relationship between the four distributions. The Omni package (com.omni.rendering) is at the centre, and Samples, Experimental, and the demo project each depend on it. Experimental is shown in a dashed frame to indicate that it is outside official support.](/omni/docs/shared/Diagrams/package-layout.svg)

## List

| Distribution | File | Contents | Support |
| --- | --- | --- | --- |
| Omni package | `Omni-<version>.tgz` (package name `com.omni.rendering`) | Logical coordinates, logarithmic rendering, the Omni Manager, the converter, and the verification Hub and Scenes | Officially supported |
| Omni Samples | `Omni.Samples-<version>.tgz` (`com.omni.rendering.samples`) | Usage examples (Quick Start) | These are examples (the scope of support is not defined on this page) |
| Omni Experimental | `Omni.Experimental-<version>.tgz` (`com.omni.rendering.experimental`) | Experimental parts (such as VirtualGeometry) and demos that use them | **Not officially supported** |
| Omni Demo | `Omni.Demo-<version>.zip` | Demo project (EarthToMoon, SolarSystem, CosmicScale, and others) | These are demos (the scope of support is not defined on this page) |

`<version>` is the release version. The distributions are available on GitHub Releases.

## How to install each one

### Omni package

In the Package Manager, press `+` and choose "Add package from tarball", then select `Omni-<version>.tgz`. URP, Input System, Timeline, VFX Graph, Cinemachine, and uGUI are installed as dependencies.

For detailed steps, see [Install](/en/omni/docs/quick-start/install/).

### Omni Samples

After installing the Omni package, install `Omni.Samples-<version>.tgz` in the same way. In the Package Manager, select "Omni Samples", then import "Quick Start" from the "Samples" tab.

### Omni Experimental

After installing the Omni package, install `Omni.Experimental-<version>.tgz` in the same way. Use the same version as the Omni package. Import the demos from the "Samples" tab in the Package Manager.

The API and behaviour of experimental parts may change. Some parts may be added to the Omni package in the future, but not all of them. For how to use them, see [Experimental features](/en/omni/docs/user-guide/experimental-features/).

### Omni Demo

Extract the zip and open it as a project in Unity Hub. The Omni package `.tgz` is included, so you do not need to install it separately.

For details, see [Demo scenes](/en/omni/docs/overview/demos/).

## Why they are split

- **Samples are not included in the package.** Samples can be updated separately from the package.
- **The demos are not packages.** They are large, so they are provided as a "project" that contains Scenes, Shaders, and settings, ready to open.
- **Experimental parts are in a separate package.** This makes it clear that they are outside official support.

## License

The Omni package is distributed under the Omni Commercial License (`LICENSE.md` included in the distribution). The demos are distributed under a non-commercial license (the document included with the demos). The sources of third-party materials are listed in the Third-Party Notices included in the distribution.

## Related

- [What is Omni](/en/omni/docs/overview/)
- [Demo scenes](/en/omni/docs/overview/demos/)
- [Requirements](/en/omni/docs/overview/requirements/)
- [Quick Start: Install](/en/omni/docs/quick-start/install/)
- [User Guide: Experimental features](/en/omni/docs/user-guide/experimental-features/)

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

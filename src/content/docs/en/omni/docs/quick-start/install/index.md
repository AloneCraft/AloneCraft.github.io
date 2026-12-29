---
title: Install
editUrl: false
description: Install Core and Quick Start, upgrade Timeline assets and add the large demos.
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/quick-start/">Quick Start</a></nav>

## Core and the comparison scene

1. Open Package Manager in a URP project. Use `+ > Add package from tarball...` and select `Omni-<version>.tgz`.
2. After compilation, select `In Project > Omni > Samples` and import `Quick Start`.
3. Open `Assets/Samples/Omni/<version>/Quick Start/QuickStart.unity`. Follow [Open the sample scene](/en/omni/docs/quick-start/sample-scene/) to compare standard and logarithmic rendering.

## Optional integrations

Start with a standard Unity Camera. Add Unity Cinemachine to use the Cinemachine observer rig. The Editor imports the Cinemachine Observer prefab into Samples. Add the matching `Omni.Timeline-<version>.tgz` to author high-precision tracks. The extension brings in Unity Timeline.

To upgrade a project with existing Omni Timeline assets, close the Editor and place the new Core and Timeline tarballs in Packages. In the dependencies of `Packages/manifest.json` add `com.alonecraft.omni.timeline` pointing to `file:Omni.Timeline-<version>.tgz` and update the Core reference to the matching version before reopening the project. Unity will resolve both together. Open the existing scene and Timeline to check the bindings and keys.

## Large demos

The large Samples are distributed separately as `Omni-Demos-<version>.unitypackage`. Install matching versions of Core, Omni Timeline and Experimental, and add Cinemachine for demos that use it. Import the archive with `Assets > Import Package > Custom Package...`, then open a scene under `Assets/Samples/Omni/<version>/Demos`.

[Package contents](/en/omni/docs/overview/packages/) · [Environment](/en/omni/docs/quick-start/check-environment/) · [Initial setup](/en/omni/docs/quick-start/initial-setup/)

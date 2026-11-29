---
title: Quick Start at a glance
editUrl: false
description: The steps to install Omni, compare standard and logarithmic rendering in the same Scene, and place your own object.
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a></nav>

In this Quick Start, you install Omni, switch the sample Scene to logarithmic rendering, and place your own object 1 light year away. At the end, nearby objects and distant celestial bodies are visible on the same screen. If you follow the steps in order, you get the same result.

## Steps

| Step | Page | What you do |
| --- | --- | --- |
| 1 | [Check your environment](/en/omni/docs/quick-start/check-environment/) | Check the Unity, URP and Graphics API versions and settings in the Editor |
| 2 | [Install](/en/omni/docs/quick-start/install/) | Install the Omni package and the samples from the Package Manager |
| 3 | [Initial setup](/en/omni/docs/quick-start/initial-setup/) | Set the URP Renderer to Forward+ (recommended) |
| 4 | [Open the sample scene](/en/omni/docs/quick-start/sample-scene/) | Import the Quick Start and open `QuickStart.unity` |
| 5 | [Open the Omni Manager](/en/omni/docs/quick-start/omni-manager/) | Open the Omni Manager from the Omni Overlay in the Scene View |
| 6 | [Switch to logarithmic rendering (convert materials)](/en/omni/docs/quick-start/switch-to-radial/) | Choose the rendering mode, review the changes and apply them |
| 7 | [Check that your shaders are supported](/en/omni/docs/quick-start/supported-shaders/) | Check for any Materials that could not be converted |
| 8 | [Set up the camera](/en/omni/docs/quick-start/camera/) | Check the logical near and logical far values of `RadialCamera` |
| 9 | [Place objects](/en/omni/docs/quick-start/place-objects/) | Add a Logical Transform to a sphere and place it 1 light year away |
| 10 | [Check the result](/en/omni/docs/quick-start/check-result/) | Press Play and check that near and distant objects are visible at the same time |

The time it takes depends on your computer and on the number of Shaders that need converting. The first switch takes longer than later ones, because Omni creates the logarithmic versions of the project's URP Shaders. This page does not promise a specific time.

## What you see at the end

- A 2 m sphere, a hill 10 km away, a body 1 million km away and a body 1 light year away all appear in the Game View at the same time.
- With standard rendering, distant bodies are not drawn correctly. With logarithmic rendering, they are drawn at their true distances and apparent sizes.
- The sphere you place yourself also appears 1 light year away.

## Before you start

- Prepare a project that uses URP (Universal Render Pipeline) in Unity `6000.6.0f1` or later.
- The packages are on GitHub Releases. Use `Omni-<version>.tgz` and `Omni.Samples-<version>.tgz`.

The demos (EarthToMoon, SolarSystem and CosmicScale) are distributed as separate projects. If you want to see the demos first, read [Install](/en/omni/docs/quick-start/install/#open-the-demo-project).

## If something goes wrong

- If the screen differs from what a step describes, read the "If something goes wrong" section of that page.
- If rendering is not what you expect, go to [Troubleshooting](/en/omni/docs/support/troubleshooting/).

## Related

- [About Omni](/en/omni/docs/overview/)
- [Supported environments](/en/omni/docs/overview/requirements/)
- [User guide](/en/omni/docs/user-guide/)

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

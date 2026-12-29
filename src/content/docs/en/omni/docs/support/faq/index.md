---
title: FAQ
editUrl: false
description: Common questions asked before purchase and right after installing, such as whether HDRP or mobile is supported, what happens to existing Materials, and whether you can go back to standard rendering.
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/support/">Support</a></nav>

These answers cover the questions that often come up before purchase and right after installing. Each answer states only facts. For more detail, follow the link in the answer. To find the cause of a symptom, use [Troubleshooting](/en/omni/docs/support/troubleshooting/).

## Supported environments

### Can I use it with HDRP?

No. Omni supports URP only. Shaders for HDRP and the Built-in Render Pipeline are not supported, and Omni does not convert them. The only exception is some of Unity's built-in Particle Materials ([Migrate an existing project](/en/omni/docs/advanced/migrate-existing-project/)). For details, see the [Compatibility matrix](/en/omni/docs/support/compatibility/).

### Which Unity and URP versions can I use?

The lowest Unity version that the package manifest specifies is `6000.7.1f1`. Development and testing use Unity `6000.7.1f1` and URP `17.7.0`. Unity 6.6 or earlier and Unity 7.0 are not supported. For the full list of versions, see the [Compatibility matrix](/en/omni/docs/support/compatibility/).

### Does it run on mobile (Android, iOS)?

No. Radial shaders need Shader Model 4.5 (equivalent to OpenGL ES 3.1). In 0.1, Android, iOS, tvOS and visionOS are not verified. A build of a Scene that contains a RadialCamera stops when the build starts. For details, see [Build and platform symptoms](/en/omni/docs/support/troubleshooting/build-and-platform/).

### Does it run on the Web (WebGL)?

It does not run on WebGL 2. Only WebGPU is supported (verified with the demo). In Player Settings, turn off Auto Graphics API and use WebGPU only.

### Does it run on platforms other than Windows?

The main verification environment is the Windows Editor and Player. Direct3D 12 is verified. Direct3D 11 is not supported. macOS (Metal), Linux and consoles are not verified. Builds are not blocked on these platforms. For the current status, see the [Compatibility matrix](/en/omni/docs/support/compatibility/).

### Can I use a Deferred Renderer?

No. Version 0.1 supports only Forward and Forward+. If a Deferred Renderer is present, the Player Build stops. See [Rendering and lighting symptoms](/en/omni/docs/support/troubleshooting/rendering-and-lighting/).

### Do 2D (Sprite) and DOTS / Entities Graphics become logarithmic?

No. In 0.1, neither is a target of the logarithmic conversion. 2D stays in standard rendering. DOTS stops when you switch to logarithmic rendering. See [Build and platform symptoms](/en/omni/docs/support/troubleshooting/build-and-platform/).

## Installation and existing projects

### What happens to existing Materials?

When you apply "Logarithmic Rendering" in the Omni Manager, Materials whose Shaders can be converted switch to logarithmic versions. The logarithmic versions of the standard URP Shaders are bundled and placed in `Assets/Radial` when they are used. Your own Shaders are converted. A Shader that cannot be converted is not replaced with a guessed similar Shader. Instead, it shows a yellow-and-black striped diagnostic display. You can go back with "Standard Rendering". See [Nothing shows or nothing changes](/en/omni/docs/support/troubleshooting/not-visible/) and [Shader conversion](/en/omni/docs/user-guide/shader-conversion/).

### Can I go back to standard rendering?

Yes. Select "Standard Rendering" in the Omni Manager and apply it.

### How do I add Omni to an existing project?

See [Adding Omni to an existing project](/en/omni/docs/advanced/migrate-existing-project/).

### I saved the Scene and it went back to standard rendering

The RadialCamera on the Camera is a change to the Scene, and it is lost unless you save the Scene. If "Auto-add RadialCamera (opened Scenes / Play / Build)" is on in the Omni Manager, the RadialCamera is added automatically when you open the Scene, press Play, and make a Player Build. See [Operation and state symptoms](/en/omni/docs/support/troubleshooting/operation-and-state/).

## Rendering and lighting

### How does it differ from standard URP?

The mapping method differs, and so does the handling of distant objects. See [Differences from standard URP](/en/omni/docs/technical/differences-from-urp/).

### Point lights and spotlights do not light objects

When the Renderer is Forward, point lights and spotlights do not light objects drawn in batches (Scene BRG). Standard Unity behaves the same way. Change the Renderer to Forward+. See [Rendering and lighting symptoms](/en/omni/docs/support/troubleshooting/rendering-and-lighting/).

### A Jupiter-sized sphere looks angular

This is a known limit, and no proven workaround exists. See [Rendering and lighting symptoms](/en/omni/docs/support/troubleshooting/rendering-and-lighting/).

## When a problem occurs

### I cannot tell whether it is a bug

Many behaviors also occur in standard Unity. First, check [Troubleshooting](/en/omni/docs/support/troubleshooting/) and [Known issues](/en/omni/docs/support/knownissues/).

### How do I report a bug?

See [Report an issue](/en/omni/docs/support/troubleshooting/report-an-issue/).

## Related

- [Troubleshooting](/en/omni/docs/support/troubleshooting/)
- [Compatibility matrix](/en/omni/docs/support/compatibility/)
- [Known issues](/en/omni/docs/support/knownissues/)
- [Limitations](/en/omni/docs/overview/limitations/)

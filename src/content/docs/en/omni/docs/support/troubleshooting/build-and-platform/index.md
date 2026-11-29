---
title: Build and platform symptoms
editUrl: false
description: The causes and fixes for a build that stops on an unsupported platform, 2D that does not become logarithmic, and switching that stops when DOTS or Entities Graphics is present.
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/support/">Support</a> › <a href="/en/omni/docs/support/troubleshooting/">Troubleshooting</a></nav>

This page covers symptoms where the build stops, the environment is outside the supported range, or switching stops because of 2D or DOTS. If the build stops because of a Deferred Renderer, see [Rendering and lighting symptoms](/en/omni/docs/support/troubleshooting/rendering-and-lighting/#using-a-deferreddeferred-renderer-makes-the-build-stop).

## The build stops on an unsupported platform

- **Symptom**: For a Scene that contains a RadialCamera, the build stops when the settings include Android, iOS, tvOS, visionOS, WebGL 2 or OpenGL ES 3.0.
- **Cause**: Radial shaders need Shader Model 4.5 (equivalent to OpenGL ES 3.1). Mobile platforms (Android, iOS, tvOS and visionOS) are not verified in 0.1, so Omni stops them as out of scope.
- **How to check**: The message shown when the build stops gives the reason and lists the current Graphics APIs. The build is stopped at its start.
- **Fix**: For the Web, use only WebGPU. In Player Settings, under the Web Other Settings, turn off Auto Graphics API and remove WebGL 2 from the list. For the list of supported platforms, see [Platforms](/en/omni/docs/user-guide/platforms/) and the [Compatibility matrix](/en/omni/docs/support/compatibility/).
- **In standard Unity**: Standard URP also works on these platforms. This is a limit of Omni's logarithmic rendering.

## 2D (such as Sprite) does not become logarithmic

- **Symptom**: The logarithmic warp is not applied to 2D drawing such as Sprite and Mesh2D. While a RadialCamera is enabled, 2D Renderers under `Omni.Logical.Transform` are hidden for that camera only.
- **Cause**: In 0.1, 2D Shaders and Renderer2D are not targets of the logarithmic conversion.
- **How to check**: In the Omni Manager, the 2D Materials are shown as "no conversion needed / out of scope". They are neither converted nor shown with the diagnostic display, and they stay standard.
- **Fix**: For 2D that is far away, draw it into a RenderTexture with a camera that has no RadialCamera, and then composite it with the main camera.
- **In standard Unity**: 2D works normally in standard Unity.

## Switching stops when DOTS / Entities Graphics is used

- **Symptom**: When a SubScene or Entities Graphics drawing exists, switching to logarithmic rendering stops and shows the reason.
- **Cause**: In Omni 0.1, DOTS / Entities Graphics drawing is not a target of logarithmic rendering.
- **How to check**: Omni detects the SubScenes in the Scene and the Entities Graphics drawing in the Editor's World by counting them. It stops before it touches the Camera, Materials or VFX. In an environment without the Entities package, this check does not work.
- **Fix**: Move the DOTS objects into a separate Scene, or treat them as outside the 0.1 scope.
- **In standard Unity**: Standard DOTS and Entities Graphics can be used normally.

## Related

- [Troubleshooting](/en/omni/docs/support/troubleshooting/)
- [Build](/en/omni/docs/user-guide/build/)
- [Platforms](/en/omni/docs/user-guide/platforms/)
- [Compatibility matrix](/en/omni/docs/support/compatibility/)
- [Limitations](/en/omni/docs/overview/limitations/)
- [Report an issue](/en/omni/docs/support/troubleshooting/report-an-issue/)

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

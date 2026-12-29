---
title: Limitations
editUrl: false
description: A list that gathers the limits of each logarithmic rendering feature in one place. Each row links to the page that has the detailed explanation.
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/user-guide/">User Guide</a></nav>

This is a list that gathers the limits of each feature in one place. **The explanations are not repeated here.** The page each row links to has the cause, the difference from standard Unity, and the workaround.

## Purpose

To know in advance what cannot be done and what to be careful about.

## When to use

- When you check the limits before adopting a feature.
- When you think "this may be a bug", and first look here for a match.

## Steps

1. In the tables below, find the row for the feature you use.
2. Open the detailed page from the link in the right column.
3. When searching by symptom, you can also use [Troubleshooting](/en/omni/docs/support/troubleshooting/).

## Rendering and lighting

| Limit | In a few words | Detailed page |
| --- | --- | --- |
| In Forward, point lights and spot lights do not hit the objects of batched rendering | A limit of standard URP. Use Forward+ | [Forward and Forward+](/en/omni/docs/user-guide/forward-and-forward-plus/), [Rendering and lighting symptoms](/en/omni/docs/support/troubleshooting/rendering-and-lighting/) |
| Deferred and Deferred+ are not supported | Using them stops a Player build | [Forward and Forward+](/en/omni/docs/user-guide/forward-and-forward-plus/), [Build](/en/omni/docs/user-guide/build/) |
| When you move the display Root, the Light Probe lighting differs from standard | Attach the dedicated components and draw with Scene BRG | [Light Probes, APV and Lightmaps](/en/omni/docs/user-guide/light-probes/) |
| Lightmaps, Light Probes and Reflection Probes are baked near the origin | If baked at a far place, light and shadows shift | [Lighting](/en/omni/docs/user-guide/lighting/), [Light Probes, APV and Lightmaps](/en/omni/docs/user-guide/light-probes/) |
| A way of drawing that cannot be given physical lighting stops without showing lighting | It does not show a plausible-looking image (Fail Closed) | [Lighting](/en/omni/docs/user-guide/lighting/) |
| A very large single surface covers nearby objects | Build it divided into small pieces | [Numerical and geometric limits](/en/omni/docs/technical/limits/), [Rendering and lighting symptoms](/en/omni/docs/support/troubleshooting/rendering-and-lighting/) |
| A very long Mesh, or one shifted far away, breaks | There are upper limits on the length and on the vertex shift | [Numerical and geometric limits](/en/omni/docs/technical/limits/) |
| A huge sphere of Jupiter or Saturn class looks angular | There is no established workaround | [Numerical and geometric limits](/en/omni/docs/technical/limits/) |

## Materials and shaders

| Limit | In a few words | Detailed page |
| --- | --- | --- |
| A Material that cannot be converted appears as yellow-and-black stripes | It does not guess and replace it with a similar shader | [Shader conversion](/en/omni/docs/user-guide/shader-conversion/), [Not visible or not changing](/en/omni/docs/support/troubleshooting/not-visible/) |
| 2D (Sprite, Mesh2D) does not become logarithmic | It stays standard | [Managing shaders](/en/omni/docs/user-guide/shaders/) |
| Only the default kinds of TextMesh Pro text switch automatically | For special kinds such as Overlay, use the Shader Graph version or register a substitute | [Shader Graph](/en/omni/docs/user-guide/shader-graph/#textmesh-pro-text) |
| A URP newer than the version range may stop the conversion | URP 17.7.x is the verified version | [Compatibility table](/en/omni/docs/support/compatibility/) |

## Batched rendering (Scene BRG)

| Limit | In a few words | Detailed page |
| --- | --- | --- |
| SpeedTree is not included in batched rendering | Normal rendering is used | [Scene BRG](/en/omni/docs/user-guide/scene-brg/) |
| The look may not change even if you change a Material in Edit Mode | Rebuild the BRG Materials | [Scene BRG](/en/omni/docs/user-guide/scene-brg/) |
| A Renderer whose Material, Mesh, Layer or shadow settings change at run time returns to normal rendering | It goes back to batched rendering at the next rebuild | [Scene BRG](/en/omni/docs/user-guide/scene-brg/) |
| `Renderer.forceRenderingOff` is not applied | Use `Renderer.enabled` | [Scene BRG](/en/omni/docs/user-guide/scene-brg/) |
| The first Play right after a switch may stop | Press Play again | [Scene BRG](/en/omni/docs/user-guide/scene-brg/), [Operation and state symptoms](/en/omni/docs/support/troubleshooting/operation-and-state/) |
| Particle System and VFX are not included in batched rendering | They are drawn with normal rendering | [Particles](/en/omni/docs/user-guide/particles/), [VFX Graph](/en/omni/docs/user-guide/vfx-graph/) |

## Effects

| Limit | In a few words | Detailed page |
| --- | --- | --- |
| VFX: MaterialPropertyBlock does not reach it. VFX far from the origin are limited to 32 | Some outputs have no verification target | [VFX Graph](/en/omni/docs/user-guide/vfx-graph/) |
| Particle System: Simulation Space other than Local is unverified | Not checked | [Particles](/en/omni/docs/user-guide/particles/) |
| Decals: support for each method of the Renderer Feature is unverified | There is a way to check when nothing is drawn | [Decals](/en/omni/docs/user-guide/decals/) |
| Terrain: 5 or more layers show the standard Terrain | Up to 4 layers | [Terrain and vegetation](/en/omni/docs/user-guide/terrain/) |
| Whether the patches that are not saved have LOD is unconfirmed | Not checked | [Terrain and vegetation](/en/omni/docs/user-guide/terrain/) |

## Platforms and builds

| Limit | In a few words | Detailed page |
| --- | --- | --- |
| Android, iOS, tvOS, visionOS, WebGL 2, OpenGL ES 3.0 and OpenGL on macOS are not supported | It stops at the start of the build | [Platform compatibility](/en/omni/docs/user-guide/platforms/), [Compatibility table](/en/omni/docs/support/compatibility/) |
| Direct3D 11 is not supported. Metal, Linux and consoles are unverified | The build is not stopped | [Compatibility table](/en/omni/docs/support/compatibility/) |
| DOTS / Entities Graphics is outside logarithmic rendering | It stops before the switch and before the build | [Build](/en/omni/docs/user-guide/build/), [Experimental features](/en/omni/docs/user-guide/experimental-features/) |
| It stops with Strip Unused Variants disabled, or with a setting that removes the BRG variants, and so on | Fix the setting | [Render pipeline settings](/en/omni/docs/user-guide/rendering-pipeline/), [Build](/en/omni/docs/user-guide/build/) |

## Operation and state

| Limit | In a few words | Detailed page |
| --- | --- | --- |
| Saving returns it to standard, or the Camera settings disappear | `RadialCamera` is a change to the Scene | [Operation and state symptoms](/en/omni/docs/support/troubleshooting/operation-and-state/) |
| If you open a demo without pressing Play, the keys do not work | A specification of Unity's Game View | [Operation and state symptoms](/en/omni/docs/support/troubleshooting/operation-and-state/) |
| Many "Unsupported" in the Verification Hub (only in the Omni development project) | Not a bug | [Verification Hub](/en/omni/docs/user-guide/verification-hub/) |
| Nothing is shown when you open a demo | Demos are distributed with Standard Rendering. Switch to logarithmic | [Not visible or not changing](/en/omni/docs/support/troubleshooting/not-visible/) |

## Others

| Limit | In a few words | Detailed page |
| --- | --- | --- |
| There is no window for making a `PoseBake` | Make it with a script | [Sequencer and Pose Bake](/en/omni/docs/user-guide/sequencer/) |
| Experimental features are not officially supported | The API and behavior change | [Experimental features](/en/omni/docs/user-guide/experimental-features/) |
| The celestial catalog asset has no dedicated editing window | Edit it in the Inspector | [Celestial catalog](/en/omni/docs/user-guide/celestial-catalog/) |

## Settings

Not applicable. This page is a list and has no settings.

## Result of changing the settings

<details class="omni-fold">
<summary>Show</summary>


Not applicable. The settings that avoid each limit are on the linked pages.

</details>

## Relation to other features

<details class="omni-fold">
<summary>Show</summary>


Unfixed bugs that affect users are also listed in [Known issues](/en/omni/docs/support/knownissues/).

</details>

## Notes

- This list is the limits within the range that was checked. Something not being listed does not mean it is supported. Environments that have not been checked are "unverified" in the [compatibility table](/en/omni/docs/support/compatibility/).
- Limits change by version. For those that have been fixed, check the linked pages and the [Changelog](/en/omni/docs/support/changelog/).

## Related

- [Troubleshooting](/en/omni/docs/support/troubleshooting/)
- [Known issues](/en/omni/docs/support/knownissues/)
- [Compatibility table](/en/omni/docs/support/compatibility/)
- [Numerical and geometric limits](/en/omni/docs/technical/limits/)

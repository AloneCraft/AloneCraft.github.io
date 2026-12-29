---
title: Limitations
editUrl: false
description: A short list of what Omni 0.1 cannot do and its limits, which you should know before you buy. The details are in Known issues and the Compatibility table.
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/overview/">Overview</a></nav>

Omni 0.1 cannot do some things and has some points you need to watch. Please read this before you buy.

## Environments and features that are not supported

| Not supported | Details |
| --- | --- |
| Deferred Renderer | Not supported. If even one Deferred or Deferred+ Renderer exists, the build stops |
| Smartphones and tablets | Android and iOS are not supported. The build stops |
| WebGL 2 | Not supported. Web means WebGPU only |
| 2D drawing | Sprites and the like are not made logarithmic. 2D under a Logical Transform is hidden by a logarithmic camera |
| Logarithmic drawing for DOTS (Entities Graphics) | Not supported in 0.1. If there is a SubScene or Entities Graphics drawing, switching stops |
| HDRP and Built-in | Only URP is supported |
| Unity 6.6 or earlier, Unity 7.0 | Not supported. Omni supports only Unity 6.7 (6000.7) with URP 17.7. In newer versions, conversion may stop |

For the list of supported environments, see [Requirements](/en/omni/docs/overview/requirements/) and the [Compatibility table](/en/omni/docs/support/compatibility/).

## Limits on appearance and lighting

| Limit | Details |
| --- | --- |
| Point lights and spotlights in Forward | In the Forward Renderer, point lights and spotlights (and their shadows) do not light objects drawn in batches (Scene BRG). Omni stops batch drawing and returns those objects to normal drawing. Standard Unity behaves the same way. If you need all the lights, use Forward+ |
| Very large single surfaces | They may cover nearby objects. Build them split into smaller pieces |
| Very long objects | Long columns and the like, 10²⁴ m or longer, break apart. Long objects that are tilted also need to be split |
| Spheres the size of Jupiter or Saturn | When you get close, they look angular. No workaround has been established |
| Light Probes and baking | In a Scene where the display Root has been moved, Light Probe lighting differs from standard. Bake near the origin |
| Materials that cannot be converted | Shaders that cannot be converted are shown with yellow and black stripes and a red X. Omni does not guess and replace them with a similar Shader |
| Lit paths that cannot receive lighting | No plausible image is output, and nothing is drawn ([Technical reference: Stop instead of guessing](/en/omni/docs/technical/fail-closed/)) |

## When you start using it

- **Installing it alone does not make it work.** You need to switch from standard to logarithmic rendering with the Omni Manager. Before switching, the demos may show nothing on screen.
- **More files are created.** Logarithmic versions of Shaders and Materials are created in `Assets/Radial` in your project ([Files Omni creates in your project](/en/omni/docs/api/configuration/project-files/)).
- **Your own Shaders may not be convertible.** There are rules for how to write them ([Developer Guide](/en/omni/docs/developer/)).

## What has not been verified yet

- **Integration with the physics engine (PhysX).** Under verification in 0.1.
- **Drawing cost.** Measured values compared with standard rendering have been published only for an overdraw test ([Performance characteristics and benchmarks](/en/omni/docs/technical/performance/)), not for ordinary Scenes. Measure in your own work.
- **Direct3D 11 on Windows.** Not supported. The build is not stopped.
- **macOS, Linux, and consoles.** Not verified. The build is not stopped.

## Track record

Omni 0.1.0 is the first formal public release. It replaces the 0.1.0 released earlier on GitHub ([Migration](/en/omni/docs/support/migration/)). It can be checked with the included demos and verification Scenes, but this document cannot yet present results from third-party works.

## More information

- Symptoms and fixes are in [Support](/en/omni/docs/support/).
- Bugs that have not been fixed are listed in [Known issues](/en/omni/docs/support/knownissues/).

## Related

- [Requirements](/en/omni/docs/overview/requirements/)
- [Use cases](/en/omni/docs/overview/use-cases/)
- [Support: Compatibility table](/en/omni/docs/support/compatibility/)
- [Support: Known issues](/en/omni/docs/support/knownissues/)

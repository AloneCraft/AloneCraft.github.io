---
title: Tutorials and what is feasible today
editUrl: false
description: A list of the 12 tutorials in the Advanced Guide, sorted into those that need only the core package, those that use a demo as teaching material, those that need experimental features, and those still under verification. You can check up front what each tutorial can achieve.
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a></nav>

The Advanced Guide has 12 tutorials for people who build games and simulations. Each page is written in this order: the finished result, prerequisites, steps, why the settings are what they are, results, and notes.

Every tutorial begins with "What is feasible". Before you read one, use the table below to check whether you can try it in your environment.

## The four feasibility categories

| Category | Meaning |
| --- | --- |
| Core only | You can try the steps with only the features of the Omni core package (`com.omni.rendering`) |
| Demo as teaching material | The page explains how an Omni demo is built, then recreates the idea on a small scale with the core package only. Parts inside the demo are specific to the demo and are not public API |
| Needs experimental features | Needs the experimental features package (`com.omni.rendering.experimental`). **Experimental features are not officially supported** |
| Under verification | Describes only what was learned by reading the implementation. Anything not confirmed on a real device is marked "unverified" |

Experimental features can change in API and behavior. Bug fixes and compatibility across versions are not promised. For how to install them, see [Experimental features](/en/omni/docs/user-guide/experimental-features/).

The demos are in a separate download, `Omni.Demo-<version>.zip` (a Unity project). The demos are distributed with Standard Rendering, so after you open a Scene, switch to Logarithmic Rendering in the Omni Manager ([Switch to logarithmic rendering](/en/omni/docs/quick-start/switch-to-radial/)).

## The list

### Core only

| Tutorial | What you build |
| --- | --- |
| [Work with astronomical distances](/en/omni/docs/advanced/astronomical-distances/) | Enter distances in light years and astronomical units accurately, in the Inspector and in code |
| [Make giant and tiny objects coexist](/en/omni/docs/advanced/giant-and-tiny/) | Show a 30 nm shape and a 1 m sphere on the same screen. The relation between the logical near and View Scale |
| [Build a large world](/en/omni/docs/advanced/large-world/) | Assemble a room that keeps its shape 10 million m from the origin. The hierarchy rules for Logical Transform |
| [Migrate an existing project to Omni](/en/omni/docs/advanced/migrate-existing-project/) | Add Omni to an existing URP project and switch to Logarithmic Rendering. Common pitfalls |

### Demo as teaching material

| Tutorial | Demo used | Notes |
| --- | --- | --- |
| [Travel from the Earth to the Moon](/en/omni/docs/advanced/earth-to-moon/) | EarthToMoon | The steps on this page use only spheres, so you can try them with the core package only. The demo's ground uses the experimental VirtualGeometry |
| [Fly through Saturn's rings](/en/omni/docs/advanced/saturn-rings/) | SolarSystem | The distant rings can be built with the core package only. The nearby ice rocks are a demo-specific part that uses the experimental VirtualGeometry |
| [Compare the sizes of stars](/en/omni/docs/advanced/star-size-comparison/) | CosmicScale | The steps on this page use only spheres, so you can try them with the core package only |
| [Reproduce a solar eclipse](/en/omni/docs/advanced/solar-eclipse/) | SolarSystem | The eclipse shadow calculation is a demo-specific shader. In the steps, you set the demo's date and time and look at the result |

### Needs experimental features

Experimental features are not officially supported.

| Tutorial | Experimental features used |
| --- | --- |
| [Descend continuously from orbit to the surface](/en/omni/docs/advanced/orbit-to-surface/) | VirtualGeometry, Streaming (Moon demo) |
| [Build planet-scale terrain](/en/omni/docs/advanced/planet-scale-terrain/) | VirtualGeometry |
| [Work with procedural generation](/en/omni/docs/advanced/procedural-generation/) | PcgWfc, VirtualObject (VoidMegastructure demo) |

### Under verification

| Tutorial | Status |
| --- | --- |
| [Work with LOD](/en/omni/docs/advanced/lod/) | So far, reading the implementation shows that LODGroup switching appears to use the unmapped distance. Measurement on a real device is unverified. The experimental VirtualObject is introduced separately |

## Suggested reading order

If you are new, start with the ones that need only the core package.

1. [Work with astronomical distances](/en/omni/docs/advanced/astronomical-distances/): learn how to enter distances.
2. [Make giant and tiny objects coexist](/en/omni/docs/advanced/giant-and-tiny/): learn the logical near and View Scale.
3. [Build a large world](/en/omni/docs/advanced/large-world/): learn the hierarchy rules and the setups to avoid.
4. [Migrate an existing project to Omni](/en/omni/docs/advanced/migrate-existing-project/): try it in your own project.
5. Use the demo-as-teaching-material tutorials to learn how things are built.

## How the categories on this page are decided

The categories follow the verification result of each page. A procedure that needs experimental features is never described as core only. What has not been confirmed is described as not confirmed.

Every page is currently a draft (`draft`). Treat them as drafts until the steps have been checked against the implementation one by one and marked verified. Screenshots and videos are in preparation.

## Related

- [Advanced Guide](/en/omni/docs/)
- [User Guide](/en/omni/docs/user-guide/)
- [Developer Guide](/en/omni/docs/developer/)
- [About the demos](/en/omni/docs/overview/demos/)
- [Experimental features](/en/omni/docs/user-guide/experimental-features/)

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

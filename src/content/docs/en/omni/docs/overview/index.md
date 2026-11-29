---
title: What is Omni
editUrl: false
description: Omni is a Unity asset that draws everything from the size of a proton to the size of the universe in one space, with one camera. This page explains what the product does and where each kind of reader should start.
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a></nav>

Omni is a Unity asset that draws things from very small to as large as the universe, **in one space, with one camera**. You can place a proton and a galaxy in the same Scene and see them on the same screen.

![A diagram that lines up objects from a proton to the observable universe on one logarithmic ruler. The scale shows powers of 10 in metres. The field of view of one camera covers all sizes.](/omni/docs/shared/Diagrams/one-camera-all-scales.svg)

*The diagram is a schematic that lines up objects by their size in powers of 10 metres.*

## What problems it solves

Unity stores object positions as `float` numbers. A `float` has about 7 significant digits, so the farther you are from the origin (the centre of the world), the coarser the position becomes. A camera also cannot draw near and far objects at the same time in the usual way.

Omni solves these two problems in two different ways.

| Problem | How Omni solves it |
| --- | --- |
| Objects jitter or shake when you move far from the origin | Positions are stored as high-digit numbers (192-bit fixed point). Only just before the screen draws them are they converted to numbers Unity can handle |
| Near and far objects cannot be drawn at the same time | The distance from your eye is compressed logarithmically when drawing. The direction is not changed, so the shape on screen is kept |

For details, read [The problems Omni solves](/en/omni/docs/overview/problems/) and [Radial logarithmic rendering, intuitively](/en/omni/docs/overview/radial-log-rendering/).

## What you get

- **The Omni package**. It contains the system that stores positions with high precision, the system that draws logarithmically, and the Omni Manager, a tool that converts Unity Materials and Shaders so they can be drawn logarithmically.
- **Examples of how to use it** (Quick Start) and **demos** (from Earth to the Moon, the solar system, from a proton to the universe, and more).
- Experimental parts. These are not officially supported.

[Packages](/en/omni/docs/overview/packages/) explains which package contains each of these.

## What it is good for and what it is not

Omni is best for works that show space, planets, and the difference in size between things. Mobile, 2D, and the Deferred Renderer are not supported. Other limits you should know before you buy are summarized in [Limitations](/en/omni/docs/overview/limitations/).

Omni 0.1 supports Unity 6000.6 and URP 17.6. Windows (Direct3D 12) and Web (WebGPU) have been tested as targets. For details, see [Requirements](/en/omni/docs/overview/requirements/).

## Reading order

| If you are | Read |
| --- | --- |
| Deciding whether to buy | [How Omni differs from standard Unity rendering](/en/omni/docs/overview/standard-vs-omni/), [Use cases](/en/omni/docs/overview/use-cases/), [Demo scenes](/en/omni/docs/overview/demos/), [Limitations](/en/omni/docs/overview/limitations/) |
| New to Omni | [Quick Start](/en/omni/docs/quick-start/) |
| Looking for how to do everyday tasks | [User Guide](/en/omni/docs/user-guide/) |
| Making a work of art | [Advanced Guide](/en/omni/docs/advanced/) |
| Writing code or Shaders | [Developer Guide](/en/omni/docs/developer/) |
| Wanting to know exactly how it works | [Technical Reference](/en/omni/docs/technical/) |
| Having a problem | [Support](/en/omni/docs/support/) |

## Related

- [The problems Omni solves](/en/omni/docs/overview/problems/)
- [How Omni differs from standard Unity rendering](/en/omni/docs/overview/standard-vs-omni/)
- [Requirements](/en/omni/docs/overview/requirements/)
- [Limitations](/en/omni/docs/overview/limitations/)

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

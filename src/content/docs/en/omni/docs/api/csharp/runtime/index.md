---
title: C# Runtime API
editUrl: false
description: The list of public runtime types.
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/api/">API Reference</a></nav>

These are the public runtime types, usable in a built Player as well. The per-category lists are generated from the source code.

For how the scope is decided, see [How to read the API reference](/en/omni/docs/api/).

<!-- BEGIN GENERATED:api-index (generated; do not edit) -->
### Components

| Type | Kind | Description |
| --- | --- | --- |
| [RadialCamera](/en/omni/docs/api/csharp/runtime/components/radial-camera/) | Class | A component on a Camera that holds the logical Near and logical Far for Radial (logarithmic) rendering. |
| [RadialSettings](/en/omni/docs/api/csharp/runtime/components/radial-settings/) | Struct | A struct that holds the Radial (logarithmic) mapping settings and computes the same mapping as the GPU on the CPU. |
| [RadialCameraToggle](/en/omni/docs/api/csharp/runtime/components/radial-camera-toggle/) | Class | A component that switches a RadialCamera on and off during Play or in a Player, to compare standard and logarithmic rendering from the same viewpoint. |
| [RadialSwitchExcludedCamera](/en/omni/docs/api/csharp/runtime/components/radial-switch-excluded-camera/) | Class | A marker Component that excludes a Camera from the switch to logarithmic rendering. |
| [Logical Transform](/en/omni/docs/api/csharp/runtime/components/logical-transform/) | Class | The component that is the source of truth for a pose, holding Logical position, rotation and signed XYZ scale in fixed point. |
| [TransformHierarchy](/en/omni/docs/api/csharp/runtime/components/transform-hierarchy/) | Class | A static class that checks the hierarchy rule of Logical Transforms. |
| [DetachResult](/en/omni/docs/api/csharp/runtime/components/detach-result/) | Struct | An immutable value that reports the result of detaching or baking a Logical Transform. |
| [DetachStatus](/en/omni/docs/api/csharp/runtime/components/detach-status/) | Enum | The categories of the result of detaching or baking a Logical Transform. |
| [NavigationBounds](/en/omni/docs/api/csharp/runtime/components/navigation-bounds/) | Class | A Component that declares the size Scene View uses for approach and flight on an object without a Renderer. |
| [RadialIdentityWarp](/en/omni/docs/api/csharp/runtime/components/radial-identity-warp/) | Class | A component that draws the Renderer or Terrain on the same GameObject with the identity mapping while keeping the Radial shader. |
| [RadialRigidAnchor](/en/omni/docs/api/csharp/runtime/components/radial-rigid-anchor/) | Class | A component that maps only one central point of the Renderer on the same GameObject and draws it with its shape preserved. |
| [RadialSceneBatchRendererExclusion](/en/omni/docs/api/csharp/runtime/components/radial-scene-batch-renderer-exclusion/) | Class | A marker component that removes its MeshRenderer from Scene BRG's automatic collection and draws it on the normal Radial MeshRenderer path. |
| [OmniNearPatch](/en/omni/docs/api/csharp/runtime/components/omni-near-patch/) | Class | A Component for near-patch extraction: it cuts out the part of a long triangle near the camera and draws it finely. |

### Lighting

| Type | Kind | Description |
| --- | --- | --- |
| [OmniLightProbeSpace](/en/omni/docs/api/csharp/runtime/lighting/omni-light-probe-space/) | Class | A component that maps a display root moved for display to the Light Probe space baked near the origin. |
| [OmniLightProbeSpaceRequirement](/en/omni/docs/api/csharp/runtime/lighting/omni-light-probe-space-requirement/) | Class | A marker component that stores in the scene that a display root needs an explicit mapping to the baked Light Probe space. |
| [OmniAdaptiveProbeVolumeSpace](/en/omni/docs/api/csharp/runtime/lighting/omni-adaptive-probe-volume-space/) | Class | A component that reflects the translation of a display root in URP's APV worldOffset. |
| [OmniAdaptiveProbeVolumeSpaceRequirement](/en/omni/docs/api/csharp/runtime/lighting/omni-adaptive-probe-volume-space-requirement/) | Class | A marker component that stores in the scene that a display root needs an explicit mapping to the baked APV space. |
| [OmniLightingSpace](/en/omni/docs/api/csharp/runtime/lighting/omni-lighting-space/) | Class | A component that converts, from scripts, between huge Logical positions and positions in the finite space used by baked lighting data. |
| [OmniVirtualShadowDynamicCaster](/en/omni/docs/api/csharp/runtime/lighting/omni-virtual-shadow-dynamic-caster/) | Class | A marker Component that makes Virtual Shadows redraw the shadows of moving or changing objects right away. |
| [OmniVirtualShadowsSceneSwitch](/en/omni/docs/api/csharp/runtime/lighting/omni-virtual-shadows-scene-switch/) | Class | A marker Component that turns on Virtual Shadows in this Scene even when it is off by default. |

### Observer camera

| Type | Kind | Description |
| --- | --- | --- |
| [RadialObserverRig](/en/omni/docs/api/csharp/runtime/observer/radial-observer-rig/) | Class | A rig that views the warped world seen by a RadialCamera from outside, through separate cameras (observer slots). |
| [RadialObserverSlot](/en/omni/docs/api/csharp/runtime/observer/radial-observer-slot/) | Class | Settings for one observer slot: its Camera, layout slot index, kind, angles and field of view. |
| [RadialObserverOrbit](/en/omni/docs/api/csharp/runtime/observer/radial-observer-orbit/) | Class | Drives the Cinemachine Virtual Camera of one observer slot every frame: distance, angles and clip range. |
| [RadialObserverChannelGuard](/en/omni/docs/api/csharp/runtime/observer/radial-observer-channel-guard/) | Class | Separates Cinemachine channels so that an observer slot's Virtual Camera is picked up only by that slot's Brain. |
| [ObserverSlotKind](/en/omni/docs/api/csharp/runtime/observer/observer-slot-kind/) | Enum | Whether an observer slot orbits or keeps a fixed angle. |
| [ObserverLayoutPreset](/en/omni/docs/api/csharp/runtime/observer/observer-layout-preset/) | Enum | How the observer slots are arranged. |
| [ObserverCorner](/en/omni/docs/api/csharp/runtime/observer/observer-corner/) | Enum | The screen corner the observer slots are placed against. |

### Logical types

| Type | Kind | Description |
| --- | --- | --- |
| [Scalar](/en/omni/docs/api/csharp/runtime/logical/scalar/) | Struct | A Q95.96 (192-bit) fixed-point number used for positions, distances and scale. |
| [ScalarField](/en/omni/docs/api/csharp/runtime/logical/scalar-field/) | Struct | A wrapper that lets Unity serialization save a Scalar. |
| [RotationScalar](/en/omni/docs/api/csharp/runtime/logical/rotation-scalar/) | Struct | A Q1.126 (128-bit) fixed-point number used for each component of a Quaternion. |
| [Vector3](/en/omni/docs/api/csharp/runtime/logical/vector3/) | Struct | A vector of three Scalar values, used for differences, directions and scale. |
| [Position3](/en/omni/docs/api/csharp/runtime/logical/position3/) | Struct | A position in Logical coordinates, kept distinct from difference vectors (Vector3). |
| [Quaternion](/en/omni/docs/api/csharp/runtime/logical/quaternion/) | Struct | A high-precision quaternion of four RotationScalar values, used for rotations in Logical coordinates. |
| [Matrix3x3](/en/omni/docs/api/csharp/runtime/logical/matrix3x3/) | Struct | A 3×3 matrix of nine Scalar values, used for bases that combine rotation, scale and shear. |
| [Math](/en/omni/docs/api/csharp/runtime/logical/math/) | Class | Constants and functions for Scalar: absolute value, rounding to integers, square root, powers and more. |
| [Precision](/en/omni/docs/api/csharp/runtime/logical/precision/) | Class | Constants that describe the fixed-point formats of Logical coordinates (Q95.96 and Q1.126). |

### Unit types

| Type | Kind | Description |
| --- | --- | --- |
| [Angle](/en/omni/docs/api/csharp/runtime/units/angle/) | Struct | A wrapping angle that splits one turn into 2⁶⁴ steps (turns in Q0.64). |
| [AngularVelocity](/en/omni/docs/api/csharp/runtime/units/angular-velocity/) | Struct | An angular velocity in fixed point. Input and output are in rad/s; the stored value is in turns/s. |
| [Duration](/en/omni/docs/api/csharp/runtime/units/duration/) | Struct | A time in seconds, stored in fixed point with 64 fractional bits. |
| [TimeScale](/en/omni/docs/api/csharp/runtime/units/time-scale/) | Struct | A time scale factor, stored in fixed point with 96 fractional bits. |
| [UnitInterval](/en/omni/docs/api/csharp/runtime/units/unit-interval/) | Struct | A ratio from 0 to 1, stored in fixed point with 126 fractional bits. |
| [Mass](/en/omni/docs/api/csharp/runtime/units/mass/) | Struct | A mass in kg, stored as a decimal coefficient of up to 38 digits and a decimal exponent. |
| [Energy](/en/omni/docs/api/csharp/runtime/units/energy/) | Struct | An energy in J, stored as a decimal coefficient of up to 38 digits and a decimal exponent. |
| [GravitationalParameter](/en/omni/docs/api/csharp/runtime/units/gravitational-parameter/) | Struct | A gravitational parameter μ (m³/s²), stored as a decimal coefficient of up to 38 digits and a decimal exponent. |

### Rendering integration

| Type | Kind | Description |
| --- | --- | --- |
| [ExternalDrawPaths](/en/omni/docs/api/csharp/runtime/rendering/external-draw-paths/) | Class | The public entry point that connects drawing paths outside Omni's Renderer, Terrain and BRG collection (such as custom GPU-driven drawing) to Omni's per-camera preparation. |
| [ExternalDrawRequirements](/en/omni/docs/api/csharp/runtime/rendering/external-draw-requirements/) | Enum | Flags that say what an external drawing path needs from Omni's per-camera preparation. |
| [RadialViewRegistry](/en/omni/docs/api/csharp/runtime/rendering/radial-view-registry/) | Class | Exposes the Radial view state (ViewSnapshot) created for each camera render. |
| [ViewSnapshot](/en/omni/docs/api/csharp/runtime/rendering/view-snapshot/) | Struct | A read-only value holding the Radial view state for one camera render: mapping center, eye position, frustum, near and far, and GPU values. |
| [GpuFrame](/en/omni/docs/api/csharp/runtime/rendering/gpu-frame/) | Struct | Camera-relative GPU values a shader uses to resolve the mapping and the eye position. |
| [DrawTransform](/en/omni/docs/api/csharp/runtime/rendering/draw-transform/) | Struct | A temporary display transform of one object, as seen from one Radial camera. |
| [RenderPose](/en/omni/docs/api/csharp/runtime/rendering/render-pose/) | Struct | An object's world pose for rendering, held in Logical coordinates (position and basis). |
| [RadialGlobalRenderSystem](/en/omni/docs/api/csharp/runtime/rendering/radial-global-render-system/) | Class | The public entry points that write the values Radial drawing needs into a per-object MaterialPropertyBlock. |
| [OmniMotionBlur](/en/omni/docs/api/csharp/runtime/rendering/omni-motion-blur/) | Class | Volume settings for motion blur that tells foreground from background. |
| [OmniMotionBlurFeature](/en/omni/docs/api/csharp/runtime/rendering/omni-motion-blur-feature/) | Class | A Renderer Feature that draws depth-aware motion blur (OmniMotionBlur) in one fullscreen pass before post-processing. |

### Sequencer

| Type | Kind | Description |
| --- | --- | --- |
| [PoseBake](/en/omni/docs/api/csharp/runtime/sequencer/pose-bake/) | Class | An asset that stores the poses of a fixed sequence as evenly spaced time samples, kept in Logical form. |
| [PoseBakeChannel](/en/omni/docs/api/csharp/runtime/sequencer/pose-bake-channel/) | Class | The time samples for one target (a camera, the main light, and so on). |
| [PoseBakeChannelKind](/en/omni/docs/api/csharp/runtime/sequencer/pose-bake-channel-kind/) | Enum | What a single bake channel drives. |
| [PoseBakeSampler](/en/omni/docs/api/csharp/runtime/sequencer/pose-bake-sampler/) | Class | Functions that compute values at any time from baked samples, staying in Logical form. |
| [PoseBakeRejection](/en/omni/docs/api/csharp/runtime/sequencer/pose-bake-rejection/) | Enum | The reason baked samples were judged unusable. |
| [BakePlaybackController](/en/omni/docs/api/csharp/runtime/sequencer/bake-playback-controller/) | Class | A component that collects, in one place for the whole sequence, whether baked data could be used. |
| [PoseBakeTrack](/en/omni/docs/api/csharp/runtime/sequencer/pose-bake-track/) | Class | A Timeline track that drives an Omni.Logical.Transform with baked Logical poses. |
| [PoseBakeClip](/en/omni/docs/api/csharp/runtime/sequencer/pose-bake-clip/) | Class | A Timeline clip that says which channel of which PoseBake drives one span of sequence time. |
| [LightBakeTrack](/en/omni/docs/api/csharp/runtime/sequencer/light-bake-track/) | Class | A Timeline track that drives a Light with baked rotation, intensity and color. |

### Celestial catalog

| Type | Kind | Description |
| --- | --- | --- |
| [CelestialCatalogAsset](/en/omni/docs/api/csharp/runtime/celestial/celestial-catalog-asset/) | Class | The single source asset for celestial physical constants (diameter, mass, axial tilt, orbital elements). |
| [CelestialBodyAuthoring](/en/omni/docs/api/csharp/runtime/celestial/celestial-body-authoring/) | Class | The source values for one celestial body, stored in CelestialCatalogAsset. Numbers are kept as decimal strings. |
| [CelestialCatalogRuntime](/en/omni/docs/api/csharp/runtime/celestial/celestial-catalog-runtime/) | Class | Provides the shared CelestialCatalogAsset in Resources as a validated snapshot. |
| [CelestialCatalogSnapshot](/en/omni/docs/api/csharp/runtime/celestial/celestial-catalog-snapshot/) | Class | A validated, read-only celestial catalog created from a CelestialCatalogAsset. |
| [CelestialBodySnapshot](/en/omni/docs/api/csharp/runtime/celestial/celestial-body-snapshot/) | Struct | Validated, immutable catalog values for one celestial body. |
<!-- END GENERATED:api-index -->

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

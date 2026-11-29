---
title: Configuration reference
editUrl: false
description: The Inspector fields of Omni's components and assets.
sidebar:
  badge:
    text: Draft
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/api/">API Reference</a></nav>

This lists the Inspector fields (serialized fields) of Omni's components and assets. Field names, types, default values and attributes are generated from the source code.

The meaning of each field is on the page linked from the type name.

- [Files Omni creates in your project](/en/omni/docs/api/configuration/project-files/)
- [Menus and shortcuts](/en/omni/docs/api/configuration/editor-menus-and-shortcuts/)

<!-- BEGIN GENERATED:api-index (generated; do not edit) -->
### [RadialCamera](/en/omni/docs/api/csharp/runtime/components/radial-camera/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Near Clip (`nearClip`) | `Omni.Logical.ScalarField` | `DefaultNearClip` |  |
| Far Clip (`farClip`) | `Omni.Logical.ScalarField` | `DefaultFarClip` |  |

### [RadialSettings](/en/omni/docs/api/csharp/runtime/components/radial-settings/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Log2 View Scale (`m_Log2ViewScale`) | `float` |  |  |
| Far Clip (`m_FarClip`) | `Omni.Logical.ScalarField` |  |  |

### [RadialCameraToggle](/en/omni/docs/api/csharp/runtime/components/radial-camera-toggle/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Target (`m_Target`) | `RadialCamera` |  | `[Tooltip("切り替えるRadialCameraです。空なら同じGameObjectのRadialCameraを使います。")]` |
| Show Button (`m_ShowButton`) | `bool` | `true` | `[Tooltip("Play中に画面左上へ切替ボタンを表示します。")]` |
| Theme (`m_Theme`) | `ThemeStyleSheet` |  | `[Tooltip("ボタンのUI Toolkitテーマです。既定でOmni同梱のRuntimeテーマを参照します。")]` |
| Sorting Order (`m_SortingOrder`) | `int` | `1000` | `[Tooltip("他のUI Toolkit画面より手前に表示するための並び順です。")]` |
| Toggle Key (`m_ToggleKey`) | `Key` | `Key.F8` | `[Tooltip("押すたびに切り替えるキーです。Noneならキー操作を使いません。")]` |

### [Logical Transform](/en/omni/docs/api/csharp/runtime/components/logical-transform/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Position X (`m_PositionX`) | `ulong[]` | `new ulong[Omni.Logical.Precision.LimbCount]` |  |
| Position Y (`m_PositionY`) | `ulong[]` | `new ulong[Omni.Logical.Precision.LimbCount]` |  |
| Position Z (`m_PositionZ`) | `ulong[]` | `new ulong[Omni.Logical.Precision.LimbCount]` |  |
| Rotation X (`m_RotationX`) | `ulong[]` | `new ulong[Omni.Logical.IntRaw128.LimbCount]` |  |
| Rotation Y (`m_RotationY`) | `ulong[]` | `new ulong[Omni.Logical.IntRaw128.LimbCount]` |  |
| Rotation Z (`m_RotationZ`) | `ulong[]` | `new ulong[Omni.Logical.IntRaw128.LimbCount]` |  |
| Rotation W (`m_RotationW`) | `ulong[]` | `new ulong[Omni.Logical.IntRaw128.LimbCount]` |  |
| Scale X (`m_ScaleX`) | `ulong[]` | `new ulong[Omni.Logical.Precision.LimbCount]` |  |
| Scale Y (`m_ScaleY`) | `ulong[]` | `new ulong[Omni.Logical.Precision.LimbCount]` |  |
| Scale Z (`m_ScaleZ`) | `ulong[]` | `new ulong[Omni.Logical.Precision.LimbCount]` |  |

### [NavigationBounds](/en/omni/docs/api/csharp/runtime/components/navigation-bounds/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Center (`m_Center`) | `UnityEngine.Vector3` | `UnityEngine.Vector3.zero` |  |
| Size (`m_Size`) | `UnityEngine.Vector3` | `UnityEngine.Vector3.one` |  |

### [OmniNearPatch](/en/omni/docs/api/csharp/runtime/components/omni-near-patch/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Reach (`m_Reach`) | `float` | `100000f` | `[Tooltip("視点からこの距離(m)の箱に入る部分を作り直します。")]` |
| Long Edge (`m_LongEdge`) | `float` | `1.0e5f` | `[Tooltip("世界の辺の長さがこれ(m)を超える三角形だけを作り直します。")]` |

### [OmniLightProbeSpace](/en/omni/docs/api/csharp/runtime/lighting/omni-light-probe-space/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Baked Space Root (`bakedSpaceRoot`) | `Transform` |  |  |

### [OmniLightingSpace](/en/omni/docs/api/csharp/runtime/lighting/omni-lighting-space/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Logical Origin (`logicalOrigin`) | `Omni.Logical.Transform` |  |  |
| Lighting Space Root (`lightingSpaceRoot`) | `global::UnityEngine.Transform` |  |  |

### [RadialObserverRig](/en/omni/docs/api/csharp/runtime/observer/radial-observer-rig/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Source (`m_Source`) | `RadialCamera` |  | `[Tooltip("ワープ中心と曲線を借りるRadialCamera。未設定ならMainCamera、無ければシーン内の有効なRadialCameraを探します。")]` |
| Distance In Scale (`m_DistanceInScale`) | `float` | `40f` | `[Tooltip("Cからカメラまでの距離をRadialの尺度S（RadialSettings.RadialScale、1で固定）の何倍にするか。")]` `[Range(5f, 200f)]` |
| Layout (`m_Layout`) | `ObserverLayoutPreset` | `ObserverLayoutPreset.OrbitWipe` |  |
| Corner (`m_Corner`) | `ObserverCorner` | `ObserverCorner.BottomRight` |  |
| Orbit Wipe Area (`m_OrbitWipeArea`) | `float` | `0.3f` | `[Tooltip("OrbitWipeの周回枠の一辺（画面幅・高さに対する比）。")]` `[Range(0.05f, 1f)]` |
| Grid Area (`m_GridArea`) | `float` | `0.6f` | `[Tooltip("FixedGrid／Combinedが占めるブロックの一辺（画面幅・高さに対する比）。")]` `[Range(0.1f, 1f)]` |
| Base Depth (`m_BaseDepth`) | `float` | `10f` | `[Tooltip("観察枠のCamera.depthの基準。主カメラより大きくします。")]` |
| Include Unwarped Culling Volume (`m_IncludeUnwarpedCullingVolume`) | `bool` | `true` | `[Tooltip("Observerカリングに通常の視錐台も含めます（Scene Viewの比較表示と同じ設定）。")]` |
| Run In Edit Mode (`m_RunInEditMode`) | `bool` |  | `[Tooltip("Editモード（Playしていないとき）でも観察枠を登録・表示します。オフならPlayモードだけで動作します。")]` |
| Focus (`m_Focus`) | `global::UnityEngine.Transform` |  | `[Tooltip("全枠が共有する注視点。Rig直下の子です。")]` |
| Slots (`m_Slots`) | `RadialObserverSlot[]` | `Array.Empty<RadialObserverSlot>()` |  |

### [RadialObserverSlot](/en/omni/docs/api/csharp/runtime/observer/radial-observer-slot/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Camera (`m_Camera`) | `Camera` |  |  |
| Index (`m_Index`) | `int` |  | `[Range(0, RadialObserverLayout.SlotCount - 1)]` |
| Kind (`m_Kind`) | `ObserverSlotKind` | `ObserverSlotKind.Orbit` |  |
| Yaw (`m_Yaw`) | `float` |  | `[Tooltip("固定枠の水平角（度）。0でCから見て+Z側の世界を正面に見ます。")]` `[Range(-180f, 180f)]` |
| Pitch (`m_Pitch`) | `float` |  | `[Tooltip("固定枠の仰角（度、±89）。正の値で上から見下ろします。")]` `[Range(-89f, 89f)]` |
| Field Of View (`m_FieldOfView`) | `float` | `50f` | `[Range(5f, 120f)]` |

### [RadialObserverOrbit](/en/omni/docs/api/csharp/runtime/observer/radial-observer-orbit/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Rig (`m_Rig`) | `RadialObserverRig` |  |  |
| Slot (`m_Slot`) | `RadialObserverSlot` |  |  |
| Virtual Camera (`m_VirtualCamera`) | `CinemachineCamera` |  |  |
| Orbital (`m_Orbital`) | `CinemachineOrbitalFollow` |  |  |
| Spin Degrees Per Second (`m_SpinDegreesPerSecond`) | `float` | `12f` | `[Header("Auto orbit (Orbit slot only)")]` `[Min(0f)]` |
| Resume Delay Seconds (`m_ResumeDelaySeconds`) | `float` | `3f` | `[Min(0f)]` |
| Drag Degrees Per Pixel (`m_DragDegreesPerPixel`) | `float` | `0.2f` | `[Header("Input (Orbit slot only)")]` `[Min(0f)]` |
| Zoom Per Scroll Unit (`m_ZoomPerScrollUnit`) | `float` | `0.0015f` | `[Min(0f)]` |
| Distance Smooth Seconds (`m_DistanceSmoothSeconds`) | `float` | `0.4f` | `[Header("Distance")]` `[Min(0.01f)]` |

### [RadialObserverChannelGuard](/en/omni/docs/api/csharp/runtime/observer/radial-observer-channel-guard/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Slot (`m_Slot`) | `RadialObserverSlot` |  |  |
| Brain (`m_Brain`) | `CinemachineBrain` |  |  |
| Virtual Camera (`m_VirtualCamera`) | `CinemachineCamera` |  |  |

### [ScalarField](/en/omni/docs/api/csharp/runtime/logical/scalar-field/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Limbs (`m_Limbs`) | `ulong[]` |  |  |

### [OmniMotionBlur](/en/omni/docs/api/csharp/runtime/rendering/omni-motion-blur/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Intensity (`intensity`) | `ClampedFloatParameter` | `new ClampedFloatParameter(0f, 0f, 1f)` |  |
| Clamp (`clamp`) | `ClampedFloatParameter` | `new ClampedFloatParameter(0.05f, 0f, 0.2f)` |  |
| Quality (`quality`) | `MotionBlurQualityParameter` | `new MotionBlurQualityParameter(MotionBlurQuality.Low)` |  |

### [OmniMotionBlurFeature](/en/omni/docs/api/csharp/runtime/rendering/omni-motion-blur-feature/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Blur Material (`blurMaterial`) | `Material` |  |  |

### [PoseBake](/en/omni/docs/api/csharp/runtime/sequencer/pose-bake/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Format Version (`m_FormatVersion`) | `int` |  |  |
| Total Bits (`m_TotalBits`) | `int` |  |  |
| Fractional Bits (`m_FractionalBits`) | `int` |  |  |
| Rotation Fractional Bits (`m_RotationFractionalBits`) | `int` |  |  |
| Scene Guid (`m_SceneGuid`) | `string` | `""` |  |
| Source Guid (`m_SourceGuid`) | `string` | `""` |  |
| Source Content Hash (`m_SourceContentHash`) | `string` | `""` |  |
| Baked Utc (`m_BakedUtc`) | `string` | `""` |  |
| Start Time Seconds (`m_StartTimeSeconds`) | `double` |  |  |
| Sample Interval Seconds (`m_SampleIntervalSeconds`) | `double` |  |  |
| Sample Count (`m_SampleCount`) | `int` |  |  |
| Target Ids (`m_TargetIds`) | `string[]` | `Array.Empty<string>()` |  |
| Channels (`m_Channels`) | `Omni.Logical.PoseBakeChannel[]` | `Array.Empty<Omni.Logical.PoseBakeChannel>()` |  |

### [PoseBakeChannel](/en/omni/docs/api/csharp/runtime/sequencer/pose-bake-channel/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Target Path (`m_TargetPath`) | `string` | `""` |  |
| Kind (`m_Kind`) | `Omni.Logical.PoseBakeChannelKind` | `Omni.Logical.PoseBakeChannelKind.CameraPose` |  |
| Sample Count (`m_SampleCount`) | `int` |  |  |
| Position Limbs (`m_PositionLimbs`) | `ulong[]` | `Array.Empty<ulong>()` |  |
| Rotation Limbs (`m_RotationLimbs`) | `ulong[]` | `Array.Empty<ulong>()` |  |
| Distance Limbs (`m_DistanceLimbs`) | `ulong[]` | `Array.Empty<ulong>()` |  |
| Look Offset Limbs (`m_LookOffsetLimbs`) | `ulong[]` | `Array.Empty<ulong>()` |  |
| Target Indices (`m_TargetIndices`) | `int[]` | `Array.Empty<int>()` |  |
| Field Of View (`m_FieldOfView`) | `float[]` | `Array.Empty<float>()` |  |
| Near Clip (`m_NearClip`) | `float[]` | `Array.Empty<float>()` |  |
| Far Clip (`m_FarClip`) | `float[]` | `Array.Empty<float>()` |  |
| Light Intensity (`m_LightIntensity`) | `float[]` | `Array.Empty<float>()` |  |
| Light Color (`m_LightColor`) | `Color[]` | `Array.Empty<Color>()` |  |

### [BakePlaybackController](/en/omni/docs/api/csharp/runtime/sequencer/bake-playback-controller/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Expected Scene Guid (`m_ExpectedSceneGuid`) | `string` | `""` |  |
| Expected Source Guid (`m_ExpectedSourceGuid`) | `string` | `""` |  |
| Expected Content Hash (`m_ExpectedContentHash`) | `string` | `""` |  |

### [PoseBakeTrack](/en/omni/docs/api/csharp/runtime/sequencer/pose-bake-track/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Channel Target Path (`m_ChannelTargetPath`) | `string` | `""` |  |

### [PoseBakeClip](/en/omni/docs/api/csharp/runtime/sequencer/pose-bake-clip/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Bake (`m_Bake`) | `Omni.Logical.PoseBake` |  |  |
| Channel Target Path (`m_ChannelTargetPath`) | `string` | `""` |  |

### [LightBakeTrack](/en/omni/docs/api/csharp/runtime/sequencer/light-bake-track/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Channel Target Path (`m_ChannelTargetPath`) | `string` | `""` |  |

### [CelestialCatalogAsset](/en/omni/docs/api/csharp/runtime/celestial/celestial-catalog-asset/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Revision (`m_Revision`) | `int` | `1` |  |
| Bodies (`m_Bodies`) | `CelestialBodyAuthoring[]` | `new CelestialBodyAuthoring[0]` |  |

### [CelestialBodyAuthoring](/en/omni/docs/api/csharp/runtime/celestial/celestial-body-authoring/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Key (`m_Key`) | `string` | `string.Empty` |  |
| Display Name (`m_DisplayName`) | `string` | `string.Empty` |  |
| Diameter Meters (`m_DiameterMeters`) | `string` | `string.Empty` |  |
| Mass Kilograms (`m_MassKilograms`) | `string` | `string.Empty` |  |
| Axial Tilt Degrees (`m_AxialTiltDegrees`) | `string` | `"0"` |  |
| Has Orbit Record (`m_HasOrbitRecord`) | `bool` |  |  |
| Orbit Center Key (`m_OrbitCenterKey`) | `string` | `string.Empty` |  |
| Semi Major Axis Meters (`m_SemiMajorAxisMeters`) | `string` | `string.Empty` |  |
| Orbital Period Seconds (`m_OrbitalPeriodSeconds`) | `string` | `string.Empty` |  |
| Eccentricity (`m_Eccentricity`) | `string` | `"0"` |  |
| Orbital Inclination Degrees (`m_OrbitalInclinationDegrees`) | `string` | `"0"` |  |

### [OmniRadialShaderSubstitutes](/en/omni/docs/api/csharp/editor/conversion/omni-radial-shader-substitutes/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Entries (`entries`) | `List<Entry>` | `new List<Entry>()` |  |

### [OmniCustomShaderConversionConfirmations](/en/omni/docs/api/csharp/editor/conversion/omni-custom-shader-conversion-confirmations/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Entries (`entries`) | `List<Entry>` | `new List<Entry>()` |  |

### [OmniRadialGraphWarningAcknowledgements](/en/omni/docs/api/csharp/editor/conversion/omni-radial-graph-warning-acknowledgements/)

| Field | Type | default | Attributes |
| --- | --- | --- | --- |
| Entries (`entries`) | `List<Entry>` | `new List<Entry>()` |  |
<!-- END GENERATED:api-index -->

---

<small>This page is a draft. Some statements have not yet been checked against the current implementation.</small>

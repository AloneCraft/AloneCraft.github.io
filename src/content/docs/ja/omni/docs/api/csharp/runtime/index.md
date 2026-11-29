---
title: C# Runtime API
editUrl: false
description: 実行時(Runtime)の公開の型の一覧。
sidebar:
  badge:
    text: 下書き
    variant: note
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/api/">API リファレンス</a></nav>

ビルドした Player でも使える、実行時の公開の型です。分類ごとの一覧は、ソースコードから自動で作っています。

範囲の決め方は [API リファレンスの読み方](/ja/omni/docs/api/) を見てください。

<!-- BEGIN GENERATED:api-index (自動生成。手で直さない) -->
### コンポーネント

| 型 | 種類 | 説明 |
| --- | --- | --- |
| [RadialCamera](/ja/omni/docs/api/csharp/runtime/components/radial-camera/) | クラス | Camera に付けて、Radial（対数）描画の論理 Near と論理 Far を持つ Component です。 |
| [RadialSettings](/ja/omni/docs/api/csharp/runtime/components/radial-settings/) | 構造体 | Radial（対数）の写像の設定と、GPU と同じ写像を CPU で計算するメソッドを持つ構造体です。 |
| [RadialCameraToggle](/ja/omni/docs/api/csharp/runtime/components/radial-camera-toggle/) | クラス | Play 中や Player で RadialCamera の有効と無効を切り替え、同じ視点で標準描画と対数描画を見比べる Component です。 |
| [RadialSwitchExcludedCamera](/ja/omni/docs/api/csharp/runtime/components/radial-switch-excluded-camera/) | クラス | 対数への切り替えの対象から、Camera を外す目印の Component です。 |
| [Logical Transform](/ja/omni/docs/api/csharp/runtime/components/logical-transform/) | クラス | Logical の位置・回転・符号付きの XYZ Scale を固定小数点で持つ、姿勢の正本の Component です。 |
| [TransformHierarchy](/ja/omni/docs/api/csharp/runtime/components/transform-hierarchy/) | クラス | Logical Transform の階層の規則を判定する静的クラスです。 |
| [DetachResult](/ja/omni/docs/api/csharp/runtime/components/detach-result/) | 構造体 | Logical Transform の Detach と Bake の結果を返す、変更できない値です。 |
| [DetachStatus](/ja/omni/docs/api/csharp/runtime/components/detach-status/) | 列挙型 | Logical Transform の Detach と Bake の結果の分類です。 |
| [NavigationBounds](/ja/omni/docs/api/csharp/runtime/components/navigation-bounds/) | クラス | Renderer を持たない対象に、Scene View の接近・飛行の基準になる大きさを宣言する Component です。 |
| [RadialIdentityWarp](/ja/omni/docs/api/csharp/runtime/components/radial-identity-warp/) | クラス | 同じ GameObject の Renderer または Terrain を、Radial の Shader のまま恒等の写像で描く Component です。 |
| [RadialRigidAnchor](/ja/omni/docs/api/csharp/runtime/components/radial-rigid-anchor/) | クラス | 同じ GameObject の Renderer を、中心の 1 点だけ写像し、形を保ったまま描く Component です。 |
| [RadialSceneBatchRendererExclusion](/ja/omni/docs/api/csharp/runtime/components/radial-scene-batch-renderer-exclusion/) | クラス | 付けた MeshRenderer を Scene BRG の自動の収集から外し、通常の Radial の MeshRenderer の経路で描く印の Component です。 |
| [OmniNearPatch](/ja/omni/docs/api/csharp/runtime/components/omni-near-patch/) | クラス | 長い三角形の、カメラに近い部分を切り出して細かく描く、近傍切り出しの Component です。 |

### 照明

| 型 | 種類 | 説明 |
| --- | --- | --- |
| [OmniLightProbeSpace](/ja/omni/docs/api/csharp/runtime/lighting/omni-light-probe-space/) | クラス | 表示のために動かした Root と、原点の近くで焼いた Light Probe の空間を対応付ける Component です。 |
| [OmniLightProbeSpaceRequirement](/ja/omni/docs/api/csharp/runtime/lighting/omni-light-probe-space-requirement/) | クラス | 表示 Root に Light Probe の焼いた空間との明示的な対応が必要なことを、Scene に保存する印の Component です。 |
| [OmniAdaptiveProbeVolumeSpace](/ja/omni/docs/api/csharp/runtime/lighting/omni-adaptive-probe-volume-space/) | クラス | 表示 Root の平行移動を、URP の APV の worldOffset に反映する Component です。 |
| [OmniAdaptiveProbeVolumeSpaceRequirement](/ja/omni/docs/api/csharp/runtime/lighting/omni-adaptive-probe-volume-space-requirement/) | クラス | 表示 Root に APV の焼いた空間との明示的な対応が必要なことを、Scene に保存する印の Component です。 |
| [OmniLightingSpace](/ja/omni/docs/api/csharp/runtime/lighting/omni-lighting-space/) | クラス | 巨大な Logical の位置と、焼いた照明のデータが使う有限な空間の位置を、スクリプトから変換する Component です。 |
| [OmniVirtualShadowDynamicCaster](/ja/omni/docs/api/csharp/runtime/lighting/omni-virtual-shadow-dynamic-caster/) | クラス | 動く物・形が変わる物の影を、Virtual Shadows がすぐ描き直すための目印の Component です。 |
| [OmniVirtualShadowsSceneSwitch](/ja/omni/docs/api/csharp/runtime/lighting/omni-virtual-shadows-scene-switch/) | クラス | この Scene では、既定が無効でも Virtual Shadows を使う、という目印の Component です。 |

### 観察カメラ

| 型 | 種類 | 説明 |
| --- | --- | --- |
| [RadialObserverRig](/ja/omni/docs/api/csharp/runtime/observer/radial-observer-rig/) | クラス | RadialCamera が見ている変形後の世界を、別のカメラ（観察の枠）から外側へ引いて見るための Rig です。 |
| [RadialObserverSlot](/ja/omni/docs/api/csharp/runtime/observer/radial-observer-slot/) | クラス | 観察の枠 1 つの設定です。Camera と、レイアウトの上の枠の番号、種類、角度、画角を持ちます。 |
| [RadialObserverOrbit](/ja/omni/docs/api/csharp/runtime/observer/radial-observer-orbit/) | クラス | 観察の枠 1 つの Cinemachine の Virtual Camera を、距離、角度、クリップの範囲について毎フレーム動かします。 |
| [RadialObserverChannelGuard](/ja/omni/docs/api/csharp/runtime/observer/radial-observer-channel-guard/) | クラス | 観察の枠の Virtual Camera を、その枠の Brain だけが拾うように、Cinemachine の Channel を分けます。 |
| [ObserverSlotKind](/ja/omni/docs/api/csharp/runtime/observer/observer-slot-kind/) | 列挙型 | 観察の枠が、周回する枠か、角度を固定した枠かを表します。 |
| [ObserverLayoutPreset](/ja/omni/docs/api/csharp/runtime/observer/observer-layout-preset/) | 列挙型 | 観察の枠の並べ方です。 |
| [ObserverCorner](/ja/omni/docs/api/csharp/runtime/observer/observer-corner/) | 列挙型 | 観察の枠を寄せる画面の隅です。 |

### Logical の型

| 型 | 種類 | 説明 |
| --- | --- | --- |
| [Scalar](/ja/omni/docs/api/csharp/runtime/logical/scalar/) | 構造体 | 位置・距離・Scale に使う Q95.96（192 bit）の固定小数点数です。 |
| [ScalarField](/ja/omni/docs/api/csharp/runtime/logical/scalar-field/) | 構造体 | Scalar を Unity のシリアライズで保存するためのラッパーです。 |
| [RotationScalar](/ja/omni/docs/api/csharp/runtime/logical/rotation-scalar/) | 構造体 | Quaternion の各成分に使う Q1.126（128 bit）の固定小数点数です。 |
| [Vector3](/ja/omni/docs/api/csharp/runtime/logical/vector3/) | 構造体 | Scalar を 3 つ持つベクトルです。差分・方向・Scale に使います。 |
| [Position3](/ja/omni/docs/api/csharp/runtime/logical/position3/) | 構造体 | Logical 座標の位置を表す型です。差分のベクトル（Vector3）と区別します。 |
| [Quaternion](/ja/omni/docs/api/csharp/runtime/logical/quaternion/) | 構造体 | RotationScalar を 4 つ持つ高精度の Quaternion です。Logical 座標の回転に使います。 |
| [Matrix3x3](/ja/omni/docs/api/csharp/runtime/logical/matrix3x3/) | 構造体 | Scalar を 9 つ持つ 3×3 行列です。回転・Scale・Shear を合成した基底に使います。 |
| [Math](/ja/omni/docs/api/csharp/runtime/logical/math/) | クラス | Scalar の定数と、絶対値・整数への丸め・平方根・累乗などの関数です。 |
| [Precision](/ja/omni/docs/api/csharp/runtime/logical/precision/) | クラス | Logical 座標の固定小数点の形式（Q95.96 と Q1.126）を表す定数です。 |

### 単位の型

| 型 | 種類 | 説明 |
| --- | --- | --- |
| [Angle](/ja/omni/docs/api/csharp/runtime/units/angle/) | 構造体 | 1 回転を 2⁶⁴ に分けた循環する角度（Q0.64 の turn）です。 |
| [AngularVelocity](/ja/omni/docs/api/csharp/runtime/units/angular-velocity/) | 構造体 | 角速度を固定小数点で持つ型です。入出力は rad/s、中身は turn/s です。 |
| [Duration](/ja/omni/docs/api/csharp/runtime/units/duration/) | 構造体 | 秒を小数部 64 bit の固定小数点で持つ時間の型です。 |
| [TimeScale](/ja/omni/docs/api/csharp/runtime/units/time-scale/) | 構造体 | 時間の倍率を小数部 96 bit の固定小数点で持つ型です。 |
| [UnitInterval](/ja/omni/docs/api/csharp/runtime/units/unit-interval/) | 構造体 | 0 以上 1 以下の比率を小数部 126 bit の固定小数点で持つ型です。 |
| [Mass](/ja/omni/docs/api/csharp/runtime/units/mass/) | 構造体 | 質量を kg で持つ型です。10 進の係数（最大 38 桁）と 10 進の指数で持ちます。 |
| [Energy](/ja/omni/docs/api/csharp/runtime/units/energy/) | 構造体 | エネルギーを J で持つ型です。10 進の係数（最大 38 桁）と 10 進の指数で持ちます。 |
| [GravitationalParameter](/ja/omni/docs/api/csharp/runtime/units/gravitational-parameter/) | 構造体 | 重力パラメータ μ（m³/s²）を持つ型です。10 進の係数（最大 38 桁）と 10 進の指数で持ちます。 |

### 描画の接続

| 型 | 種類 | 説明 |
| --- | --- | --- |
| [ExternalDrawPaths](/ja/omni/docs/api/csharp/runtime/rendering/external-draw-paths/) | クラス | Omni が集める Renderer・Terrain・BRG の外で描く経路(GPU 駆動の独自の描画など)を、Omni のカメラの準備へつなぐ公開の入口です。 |
| [ExternalDrawRequirements](/ja/omni/docs/api/csharp/runtime/rendering/external-draw-requirements/) | 列挙型 | 外部の描画経路が、Omni のカメラの準備に求めることを表すフラグです。 |
| [RadialViewRegistry](/ja/omni/docs/api/csharp/runtime/rendering/radial-view-registry/) | クラス | カメラの描画ごとに作られる Radial のビューの状態(ViewSnapshot)を公開する入口です。 |
| [ViewSnapshot](/ja/omni/docs/api/csharp/runtime/rendering/view-snapshot/) | 構造体 | 1 回のカメラ描画に対応する、Radial のビューの状態(写像の中心、目の位置、錐台、Near・Far、GPU 用の値)を持つ読み取り専用の値です。 |
| [GpuFrame](/ja/omni/docs/api/csharp/runtime/rendering/gpu-frame/) | 構造体 | シェーダーが写像と目の位置を解くための、カメラ相対の GPU 用の値です。 |
| [DrawTransform](/ja/omni/docs/api/csharp/runtime/rendering/draw-transform/) | 構造体 | 1 台の Radial カメラから見た、1 つの物体の一時的な表示の変換です。 |
| [RenderPose](/ja/omni/docs/api/csharp/runtime/rendering/render-pose/) | 構造体 | Logical 座標で持つ、物体の描画用のワールド姿勢(位置と基底)です。 |
| [RadialGlobalRenderSystem](/ja/omni/docs/api/csharp/runtime/rendering/radial-global-render-system/) | クラス | Radial の描画に必要な値を、物体ごとの MaterialPropertyBlock へ書く公開の入口です。 |
| [OmniMotionBlur](/ja/omni/docs/api/csharp/runtime/rendering/omni-motion-blur/) | クラス | 手前と奥を区別して動きのぼかしをかける、Volume の設定です。 |
| [OmniMotionBlurFeature](/ja/omni/docs/api/csharp/runtime/rendering/omni-motion-blur-feature/) | クラス | 奥行きを見る動きのぼかし(OmniMotionBlur)を、ポストエフェクトの前に 1 回の全画面処理で描く Renderer Feature です。 |

### Sequencer

| 型 | 種類 | 説明 |
| --- | --- | --- |
| [PoseBake](/ja/omni/docs/api/csharp/runtime/sequencer/pose-bake/) | クラス | 固定の演出の姿勢を、等間隔の時刻のサンプル列として Logical のまま焼いたアセットです。 |
| [PoseBakeChannel](/ja/omni/docs/api/csharp/runtime/sequencer/pose-bake-channel/) | クラス | 1 つの対象（カメラ、主光源など）の、時刻のサンプル列です。 |
| [PoseBakeChannelKind](/ja/omni/docs/api/csharp/runtime/sequencer/pose-bake-channel-kind/) | 列挙型 | 1 本のベイクのチャンネルが何を動かすかを表します。 |
| [PoseBakeSampler](/ja/omni/docs/api/csharp/runtime/sequencer/pose-bake-sampler/) | クラス | 焼いたサンプル列から、任意の時刻の値を Logical のまま求める関数です。 |
| [PoseBakeRejection](/ja/omni/docs/api/csharp/runtime/sequencer/pose-bake-rejection/) | 列挙型 | 焼いたサンプルを使えないと判断した理由です。 |
| [BakePlaybackController](/ja/omni/docs/api/csharp/runtime/sequencer/bake-playback-controller/) | クラス | 焼いたデータを使えたかを、シーケンス全体で 1 か所に集める Component です。 |
| [PoseBakeTrack](/ja/omni/docs/api/csharp/runtime/sequencer/pose-bake-track/) | クラス | 焼いた Logical の姿勢で Omni.Logical.Transform を動かす Timeline の Track です。 |
| [PoseBakeClip](/ja/omni/docs/api/csharp/runtime/sequencer/pose-bake-clip/) | クラス | シーケンスの時刻の 1 区間を、どの PoseBake のどのチャンネルで動かすかを持つ Timeline の Clip です。 |
| [LightBakeTrack](/ja/omni/docs/api/csharp/runtime/sequencer/light-bake-track/) | クラス | 焼いた回転、光の強さ、色で Light を動かす Timeline の Track です。 |

### 天体カタログ

| 型 | 種類 | 説明 |
| --- | --- | --- |
| [CelestialCatalogAsset](/ja/omni/docs/api/csharp/runtime/celestial/celestial-catalog-asset/) | クラス | 天体の物理定数（直径、質量、自転軸の傾き、軌道要素）を持つ、唯一の元データのアセットです。 |
| [CelestialBodyAuthoring](/ja/omni/docs/api/csharp/runtime/celestial/celestial-body-authoring/) | クラス | CelestialCatalogAsset に保存する、天体 1 つ分の元の値です。数値は 10 進の文字列で持ちます。 |
| [CelestialCatalogRuntime](/ja/omni/docs/api/csharp/runtime/celestial/celestial-catalog-runtime/) | クラス | Resources に置いた共有の CelestialCatalogAsset を、検証済みの Snapshot として渡します。 |
| [CelestialCatalogSnapshot](/ja/omni/docs/api/csharp/runtime/celestial/celestial-catalog-snapshot/) | クラス | CelestialCatalogAsset から作る、検証済みで読み取り専用の天体のカタログです。 |
| [CelestialBodySnapshot](/ja/omni/docs/api/csharp/runtime/celestial/celestial-body-snapshot/) | 構造体 | 天体 1 つ分の、検証済みで変わらないカタログの値です。 |
<!-- END GENERATED:api-index -->

---

<small>このページは下書きです。記述と現在の実装との照合が済んでいない箇所があります。</small>

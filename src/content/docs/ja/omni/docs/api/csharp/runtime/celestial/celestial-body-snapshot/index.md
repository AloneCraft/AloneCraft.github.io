---
title: CelestialBodySnapshot
editUrl: false
description: 天体 1 つ分の、検証済みで変わらないカタログの値です。
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/api/">API リファレンス</a> › <a href="/ja/omni/docs/api/csharp/runtime/">C# Runtime API</a></nav>

<!-- 自動生成(Documentation/Tools/ApiGenerator)。手で直さない。説明は _notes/Omni.Celestial.CelestialBodySnapshot.md に書く。 -->

| | |
| --- | --- |
| 種類 | 構造体 |
| 名前空間 | `Omni.Celestial` |
| アセンブリ | `Omni.Celestial.Core` |
| ソース | `Assets/Omni/Core/Runtime/Celestial/Runtime/CelestialCatalogSnapshot.cs` |

```csharp
public readonly struct CelestialBodySnapshot
```

天体 1 つ分の、検証済みで変わらないカタログの値です。[CelestialCatalogSnapshot](/ja/omni/docs/api/csharp/runtime/celestial/celestial-catalog-snapshot/) の `Bodies`、`GetAt`、`TryGet` から得ます。

幾何の量は [Scalar](/ja/omni/docs/api/csharp/runtime/logical/scalar/)、質量は [Mass](/ja/omni/docs/api/csharp/runtime/units/mass/) で持ちます。`float` や `double` にはしません（[Logical 座標](/ja/omni/docs/user-guide/logical-transform/)）。

## しくみ

<iframe class="omni-interactive" src="/omni/docs/shared/Interactive/api-map/index.html?area=celestial&amp;type=celestial-body-snapshot" title="このページが働く場所の図" loading="lazy" height="360"></iframe>

[図を別のタブで開く](/omni/docs/shared/Interactive/api-map/index.html?area=celestial&type=celestial-body-snapshot)

## フィールド

### Key

```csharp
public readonly string Key
```

天体のキーです。大文字小文字を区別します。

### DisplayName

```csharp
public readonly string DisplayName
```

画面に出す表示名です。

### Physical

```csharp
public readonly CelestialPhysicalConstants Physical
```

物理定数（`CelestialPhysicalConstants`）です。赤道の直径 `DiameterMeters`（m、`Scalar`）、質量 `Mass`（`Mass`、正規の単位は kg）、自転軸の傾き `AxialTiltDegrees`（度、`Scalar`）を持ちます。`TryGetRadiusMeters` で赤道の半径（m）を得られます。

### Orbit

```csharp
public readonly CelestialOrbitalElements Orbit
```

軌道要素（`CelestialOrbitalElements`）です。`IsDefined` が `false` なら軌道を持たず、ほかの値は空の文字列と 0 です。持つ値は、中心の天体のキー `CentralBodyKey`、軌道長半径 `SemiMajorAxisMeters`（m）、周期 `OrbitalPeriodSeconds`（秒）、離心率 `Eccentricity`、軌道傾斜角 `InclinationDegrees`（度）です。数値はすべて `Scalar` です。

## コンストラクター

### CelestialBodySnapshot

```csharp
public CelestialBodySnapshot(string key, string displayName, CelestialPhysicalConstants physical, CelestialOrbitalElements orbit)
```

値を指定して作ります。`null` の文字列は空の文字列にします。このコンストラクターは値を検証しません。検証済みの値が必要なときは、`CelestialCatalogSnapshot.TryCreate` を通してください。

---

<small>Omni 0.1.0 のソースから自動で作ったページです。</small>

---
title: ObserverSlotKind
editUrl: false
description: 観察の枠が、周回する枠か、角度を固定した枠かを表します。
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/api/">API リファレンス</a> › <a href="/ja/omni/docs/api/csharp/runtime/">C# Runtime API</a></nav>

<!-- 自動生成(Documentation/Tools/ApiGenerator)。手で直さない。説明は _notes/Omni.Observer.ObserverSlotKind.md に書く。 -->

| | |
| --- | --- |
| 種類 | 列挙型 |
| 名前空間 | `Omni.Observer` |
| アセンブリ | `Omni.RadialObserver` |
| ソース | `Assets/Omni/Core/Runtime/Observer/RadialObserverSlot.cs` |

```csharp
public enum ObserverSlotKind
```

観察の枠（[RadialObserverSlot](/ja/omni/docs/api/csharp/runtime/observer/radial-observer-slot/)）が、周回する枠か、角度を固定した枠かを表します。

## しくみ

<iframe class="omni-interactive" src="/omni/docs/shared/Interactive/api-map/index.html?area=observer&amp;type=observer-slot-kind" title="このページが働く場所の図" loading="lazy" height="360"></iframe>

[図を別のタブで開く](/omni/docs/shared/Interactive/api-map/index.html?area=observer&type=observer-slot-kind)

## 値

| 名前 | 値 | 説明 |
| --- | --- | --- |
| `Orbit` | `0` | 周回の枠です。自動で周回し、枠の内側の右ドラッグで回し、ホイールで拡大・縮小します。操作をやめて一定の時間がたつと周回に戻ります（[RadialObserverOrbit](/ja/omni/docs/api/csharp/runtime/observer/radial-observer-orbit/)）。 |
| `Fixed` | `1` | 固定の枠です。枠の `Yaw` と `Pitch` の角度から見ます。 |

---

<small>Omni 0.1.0 のソースから自動で作ったページです。</small>

---
title: ObserverCorner
editUrl: false
description: 観察の枠を寄せる画面の隅です。
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/ja/omni/docs/">ホーム</a> › <a href="/ja/omni/docs/api/">API リファレンス</a> › <a href="/ja/omni/docs/api/csharp/runtime/">C# Runtime API</a></nav>

<!-- 自動生成(Documentation/Tools/ApiGenerator)。手で直さない。説明は _notes/Omni.Observer.ObserverCorner.md に書く。 -->

| | |
| --- | --- |
| 種類 | 列挙型 |
| 名前空間 | `Omni.Observer` |
| アセンブリ | `Omni.RadialObserver` |
| ソース | `Assets/Omni/Core/Runtime/Observer/RadialObserverLayout.cs` |

```csharp
public enum ObserverCorner
```

観察の枠を寄せる画面の隅です。[RadialObserverRig](/ja/omni/docs/api/csharp/runtime/observer/radial-observer-rig/) の `Corner` で選びます。どのレイアウト（[ObserverLayoutPreset](/ja/omni/docs/api/csharp/runtime/observer/observer-layout-preset/)）でも、枠のまとまりをこの隅に接して置きます。

## しくみ

<iframe class="omni-interactive" src="/omni/docs/shared/Interactive/api-map/index.html?area=observer&amp;type=observer-corner" title="このページが働く場所の図" loading="lazy" height="360"></iframe>

[図を別のタブで開く](/omni/docs/shared/Interactive/api-map/index.html?area=observer&type=observer-corner)

## 値

| 名前 | 値 | 説明 |
| --- | --- | --- |
| `BottomRight` | `0` | 右下に置きます。 |
| `BottomLeft` | `1` | 左下に置きます。 |
| `TopRight` | `2` | 右上に置きます。 |
| `TopLeft` | `3` | 左上に置きます。 |

---

<small>Omni 0.1.0 のソースから自動で作ったページです。</small>

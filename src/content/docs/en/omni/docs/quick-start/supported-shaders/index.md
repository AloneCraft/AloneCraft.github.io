---
title: Check that your shaders are supported
editUrl: false
description: After switching, check each Material's state on the Materials tab. Materials that could not be converted show a diagonal-stripe diagnostic display, and how to tell them apart.
---

<nav class="omni-breadcrumb" aria-label="breadcrumb"><a href="/en/omni/docs/">Home</a> › <a href="/en/omni/docs/quick-start/">Quick Start</a></nav>

After you switch to logarithmic rendering, check that every Material has become a logarithmic version. Omni does not guess a similar Shader to replace a Material that cannot be converted. Instead, that Material is drawn with a diagnostic display: yellow and black stripes with a red X.

## Where to inspect each material’s conversion

Select one material and read its original shader and current state. For a conversion error, open that row’s details to identify the affected material.

![Where to inspect each material’s conversion](/omni/docs/shared/Images/materials-tab.png)

This image shows an earlier version. The number and layout of the columns differ in the current version.

## Steps

1. Open the `Materials` tab of the Omni Manager.
2. Click the `Problem` heading of the list to sort it, so that the rows that need attention come together. Use the search field at the upper right to filter.
3. Check the `Current Shader state` column in the list.
4. Hover over the `Shader in use`, `Logarithmic version status` and `Problem` cells to see details and reasons.

The list columns are `Material`, `Shader in use`, `Current Shader state`, `Logarithmic version status`, `Usage` and `Problem`.

## Reading the state

| `Current Shader state` | Meaning | What to do |
| --- | --- | --- |
| Standard | Still uses the standard Shader | After switching, check the reason in the `Problem` column |
| Logarithmic | Uses the logarithmic Shader | Nothing |
| Conversion error / Diagnostic display active | Could not be converted, and replaced by a diagnostic Material | See "When the diagnostic display appears" below |
| Conversion not required / Excluded | Confirmed that conversion is not needed (such as Fullscreen or Skybox) | Nothing |

- Even if Materials that cannot be converted remain, the switch still completes (only an unconvertible Decal stops it, with nothing changed). In this case, the `Switch to` field at the top shows `Logarithmic (warnings N)`.
- The warnings area shows `Conversion error / Diagnostic display active: N Material(s) that cannot be converted (M Renderer slot(s) that use them)`. This area disappears when you reopen the Omni Manager.

## When the diagnostic display appears

The diagnostic display is drawn as yellow and black stripes with a red X. It is not magenta. Magenta is what Unity shows when it cannot find a Shader, and it is a different thing.

1. In the `Materials` tab list, select the row with `Conversion error / Diagnostic display active`.
2. Read `Asset path` and `Source Shader` in `Details`.
3. In the Console, search for `[OmniShaderGen]`, and read where the conversion stopped.
4. Take the action for each cause as follows.

| Example cause | Action |
| --- | --- |
| Your own Shader | Check its state in the `Shaders` tab, and read [Supporting custom shaders](/en/omni/docs/developer/custom-shaders/) |
| Special TextMesh Pro Shader (Overlay, Bitmap, Surface, Sprite) | Use the TMP Shader Graphs (`TMP_SDF-URP Lit`, `TMP_SDF-URP Unlit`), or register a substitute Shader |
| Fixed-function Shader (makes colors with `SetTexture` and similar) | Create a URP Shader with the same render state, and register it as a substitute |
| URP or Unity version is newer than what Omni supports | Set the version to the range in [Check your environment](/en/omni/docs/quick-start/check-environment/) |

To return to standard rendering, follow the steps in [Switch to logarithmic rendering (convert materials)](/en/omni/docs/quick-start/switch-to-radial/#return-to-standard-rendering) and press `Apply Standard Rendering`.

## Quick Start Materials

The four spheres in the Quick Start use the standard URP Shader. So normally they all become `Logarithmic`. If a diagnostic display appears, check the cause with the steps above.

## If something goes wrong

- If you changed a value of a Material but the appearance does not change, see [Troubleshooting](/en/omni/docs/support/troubleshooting/).
- 2D Materials (such as Sprites) are not converted. They stay standard, and the list shows `Conversion not required / Excluded`. A 2D Renderer under an `Omni.Logical.Transform` is not shown while `RadialCamera` is enabled.

## Related

- [Managing materials](/en/omni/docs/user-guide/materials/)
- [Shader conversion](/en/omni/docs/user-guide/shader-conversion/)
- [Materials tab](/en/omni/docs/user-guide/omni-manager-materials/)
- [Supporting custom shaders](/en/omni/docs/developer/custom-shaders/)
- [Limitations](/en/omni/docs/overview/limitations/)

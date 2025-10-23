# RGB, HSL, OKLCH, WTF??

===

> February 2025 - Tailwind v4
> We shipped the first preview of Tailwind v4 and React 19. Ready for you to try out. You can start using it today.
>
> What's New:
>
> - **HSL colors are now converted to OKLCH.**
> - ...

In general, there has been a lot of additions to CSS in the last couple of years.

===

## layout: two-column

# What are colors?

- Radiation that we can perceive with out eyes
- (Most) Humans can see radiation in the range 380-750nm

- Black is the absence of any radiation
- White is a combination of _several_ different wavelengths

<!-- column -->

<Component:ColorSpectrum steps="360" height="100" />

_Note the "spikes" in the color bands_

===

## layout: two-column

## How we see color

Our eyes contain two types of photoreceptors:

- **Rods** - Sensitive to light intensity (night vision)
- **Cones** - Detect color information

We have **three types of cones**:

- **S-cones** - Short wavelengths (blue ~420nm)
- **M-cones** - Medium wavelengths (green ~530nm)
- **L-cones** - Long wavelengths (red ~560nm)

In general, we are better at perceiving color when it is "light". But cones (and colors) are not crated equally: we perceive colors differently.

<!-- column -->

![Trump staring into the sun](https://i.insider.com/599b2f54f1a85077738b5855?width=1200&format=jpeg)
![Photoreceptor in the human eye](/images/photoreceptors.png)

===

## layout: two-column

## How (most) Displays Produce Color

Common displays consists of a large array of pixels. Each pixel contains three sub-pixel: one green, one red and one blue.

- **CRT monitors** - Electron beams are shot at a membrane lined RGB phosphors, that produce light when hit.
- **LCD displays** - Backlight through RGB color filters. The "liquid crystal" re-aligns itself to block light.
- **OLED displays** - Self-emissive RGB sub-pixels. Organic compound that are exited to produce colors .

Monochrome displays rely on the same technologies, but with fewer sub-pixels.

All three technologies produce color by mixing **Red, Green, and Blue** light, which align with how are eyes perceive light.

<!-- column -->

![How a CRT display work](/images/crt.png)
![Sub-pixels](/images/subpixel.png)

===

## Evolution of Color in Code

The journey of digital color: from constraints in storage and space, to screens more often than not being the limiting factor.

1. **Monochrome displays** (1960s-70s) - Black and green (mostly) only
2. **Limited palettes** (1980s) - 16 colors, then 256 colors
3. **sRGB standard** (1996) - Standard RGB, 16.7 million colors
4. **Modern era** - Change in priority: make it easier for humans rather than computers to.

Each step was constrained by hardware limitations, now we can focus on **human perception** instead.

===

## The RGB/Hex Era

<Component:ColorPicker title="RGB Color space" initialColor="#ff6b6b" />

===

## layout: two-column

# Strengths:

- Direct mapping to how our screens and eyes work.
- Simple for computers to process
- Maps to how our eyes work

`sRGB` remains the de-facto standard on the web. Not only because it is how many developers think of colors. But also because it is the default color space for many displays still. The colors in the sRGB color space can be reliable produced by any monitor

<!-- column -->

![sRGB in NIC xyc](https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/SRGB_chromaticity_CIE1931.svg/500px-SRGB_chromaticity_CIE1931.svg.png)

===

## layout: two-column

# Weaknesses:

- Color mixing is unintuitive
- Hard to maintain color relationships
  - How is this color `#4daf1b` compared to `#2e8501`

<Component:ColorScale steps="360" height="100" />

- It can be hard to create linear gradients that do not dip into grey in the middle.

<!-- column -->

![drop of in colors](https://webkit.org/wp-content/uploads/sRGB-outline.png)

- sRGB produces 255³ ≈ 16.8 million colors which are, but we still only cover about 35% of colors humans can see
- We a missing some great and vibrant colors.

===

## layout: two-column

## HSL

**Hue, Saturation, Lightness** - A more intuitive model for developers and designers

- Intuitive adjustments (keep hue, change lightness)

  - Hue: The color from (0°-360°) color wheel
  - Saturation: 0-100 (gray - max color)
  - Lightness: 0-100 (black - white)
  - You no longer have to tweak the green channel to make red appear brighter

- Easier theming (shift hue, maintain saturation/lightness)\*
- Make it easy to create themes
  -- Find contrast and accent colors on the color wheel
- Makes it easier to think of colors in terms of a system

<!-- column -->

<Component:HSLWheel size="300" lightness="50" />

===

## The problem with HSL

HSL lightness resembles the amount of black or white added to a pure color

<Component:ColorSpectrum steps="360" height="100" />

_Cones and colors are not created equally, we perceive some colors better than others. Some colors appear more saturated than others_

- Colors that activate several cones appear brighter
- We are more sensitive to certain wavelengths
- Using the same uniform scale of lightness and saturation does not work for different hues

===

# HSL Color scheme demo

<Component:HSLShowcase initialHue="180" />

This makes iterations and tweaks in designsystems less predictable. Certain colors with the same saturation and lightness might suddenly not be accessible or fit with other colors any more.

===

## (ok)LCH to the rescue

Created by Oklab and Björn Ottosson in 2020. LCH/LAB was described back in the 70's

> LCH lightness describes the relative brightness of a color compared to a similarly illuminated white.

- **L** – Perceived lightness (0-1). Appears consistent to our eyes
- **C** – Chroma, from gray to max saturation In theory the scale can be infinite for different
- **H** – Hue stil the color itself (0°-360°)

Colors no longer have the same scales. Chroma is different for various hues

[Demo made by smart people](https://oklch.com/#0.9333,0.1209,62.34,100)

- Bonus Color space agnostic
  - Natively supports the `P3` color space, which is slowly replacing `sRGB`
  - Has built in mechanisms for falling back to safe colors space

===

## Perceptual Uniformity in Action

<Component:OklchUniformity />

- Change hue while maintaining perceived lightness
- Predictable accessibility
- Consistent design systems

===

<Component:OklchShowcase initialHue="180" />

===

## layout: two-column

# Some challenges though

- okLCH tries has a fallback if colors are unsupported.
- Not as "elegant" as HSL and RGB.
- Not supported in Figma
- _Feels_ less predictable than RGB and HSL
- Sometimes hard to directly compare colors in different colors spaces
  - LCH is not rooted in sRGB
- LCH also has a funky bug where purple colors shifts into blue for some hues of blue.
  - okLCH fixes this!

<!-- column -->

<Component:ColorScaleComparison />

===

# Would you like to know more?

- Displays and color spaces https://www.makingsoftware.com/
  - A lot of cool stuff to be written about in the future
- Evil martians https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl
  - Many good blog posts on CSS
- Josh Comeau https://www.joshwcomeau.com/css/color-formats/
  - Guru on everything Frontend and CSS
- Björn Ottosson 🇸🇪 https://bottosson.github.io/posts/oklab/
  - If you want to be confused again about color
- D3 for everything color and data viz 🧙‍♀️ https://d3js.org/

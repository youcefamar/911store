---
version: alpha
name: Boutique 911
description: |
  Boutique 911 embodies refined luxury through minimalist elegance. The design
  system prioritizes whitespace, sophisticated typography, and restrained colour
  to create an aspirational yet approachable boutique aesthetic. A nearly
  monochromatic palette of deep black (#0D0D0D), pure white, and warm greys
  establishes an editorial quality reminiscent of high-end fashion and
  jewellery. Decorative gradients with ultra-fine opacity layers (ranging from
  0.02 to 0.4) add subtle depth without visual noise. The typeface pairing of
  Cormorant Garamond for display and headings with Inter for body text creates a
  bridge between classical luxury and contemporary functionality. Every layout
  element—buttons, cards, navigation—adopts sharp corners (0px), reinforcing a
  contemporary, cut-glass precision that rejects ornament.
colors:
  primary: "#0D0D0D"
  canvas: "#FFFFFF"
  on-primary: "#FFFFFF"
  ink: "#0D0D0D"
  body: "#666666"
  hairline: "#EBEBEB"
  neutral-1: "#262626"
  neutral-2: "#F5F5F5"
typography:
  display-xl:
    fontFamily: "Cormorant Garamond"
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 25.2px
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 60px
    fontWeight: 300
    lineHeight: 1
    letterSpacing: 0.16px
  display-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 1.2px
  heading-xl:
    fontFamily: "Cormorant Garamond"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.11
    letterSpacing: -0.9px
  heading-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.75px
  heading-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0.48px
  heading-sm:
    fontFamily: "Cormorant Garamond"
    fontSize: 14px
    fontWeight: 300
    lineHeight: 1.43
    letterSpacing: 0.35px
  heading-sm-strong:
    fontFamily: "Cormorant Garamond"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: 0.28px
  heading-xs:
    fontFamily: "Cormorant Garamond"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 2.4px
    textTransform: uppercase
  body-xl:
    fontFamily: "Cormorant Garamond"
    fontSize: 20px
    fontWeight: 300
    lineHeight: 1.4
    letterSpacing: 0.5px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1.6
    letterSpacing: 0.16px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 300
    lineHeight: 1.43
    letterSpacing: 0.16px
  body-md-strong:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: 0.16px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 300
    lineHeight: 1.7
    letterSpacing: 0.16px
  body-xs:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: 300
    lineHeight: 1.6
    letterSpacing: 1.5px
    textTransform: uppercase
  button:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 1.5px
    textTransform: uppercase
  caption-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 300
    lineHeight: 1.33
    letterSpacing: 0.16px
  caption-sm-uppercase:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 300
    lineHeight: 1.33
    letterSpacing: 2.4px
    textTransform: uppercase
  caption-sm-strong:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: 0.3px
  caption-xs:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: 300
    lineHeight: 1.6
    letterSpacing: 2px
    textTransform: uppercase
  caption-xs-2:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: 300
    lineHeight: 1.6
    letterSpacing: 4px
    textTransform: uppercase
  caption-xs-strong:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 4px
    textTransform: uppercase
rounded:
  none: 0px
  full: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 28px
  xxxl: 32px
  section: 40px
  band: 48px
borderWidths:
  thin: 1px
shadows:
  sm: "rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px"
elevationStrategy: layered-micro
themes:
  derived: dark # the other theme is the site's measured palette
  light:
    bg: "#FFFFFF"
    surface: "#F7F7F7"
    surfaceRaised: "#EEEEEE"
    text: "#0D0D0D"
    textMuted: "#666666"
    border: "#EBEBEB"
    accent: "#0D0D0D"
    accentFg: "#FFFFFF"
    focusRing: "#0D0D0D"
    elevation: shadow
  dark:
    bg: "#0F0F10"
    surface: "#1D1D1E"
    surfaceRaised: "#29292A"
    text: "#F5F5F5"
    textMuted: "#9E9E9E"
    border: "#353536"
    accent: "#7D7D7D"
    accentFg: "#0B0B0C"
    focusRing: "#5F5F5F"
    elevation: "border+surface"
gradients:
  - context: hero
    kind: radial
    value: "radial-gradient(60% 50%, rgba(13, 13, 13, 0.02), rgba(0, 0, 0, 0))"
  - context: hero
    kind: linear
    value: "linear-gradient(rgba(255, 255, 255, 0.4), rgba(0, 0, 0, 0), rgba(255, 255, 255, 0.7))"
  - context: hero
    kind: linear
    value: "linear-gradient(to right, rgba(255, 255, 255, 0.2), rgba(0, 0, 0, 0), rgba(255, 255, 255, 0.2))"
  - context: section
    kind: linear
    value: "linear-gradient(135deg, rgba(0, 0, 0, 0) 40%, rgba(255, 255, 255, 0.1) 50%, rgba(0, 0, 0, 0) 60%)"
  - context: section
    kind: linear
    value: "linear-gradient(to top, rgba(13, 13, 13, 0.15), rgba(0, 0, 0, 0), rgba(0, 0, 0, 0))"
  - context: section
    kind: linear
    value: "linear-gradient(rgb(255, 255, 255), rgba(245, 245, 245, 0.1), rgb(255, 255, 255))"
components:
  button-primary:
    typography: "{typography.body-xs}"
    textColor: "{colors.on-primary}"
    height: 36px
    padding: "10px 0px 10px 0px"
    backgroundColor: "rgba(13, 13, 13, 0.9)"
  button-outline:
    typography: "{typography.caption-sm}"
    textColor: "{colors.ink}"
    border: "1px solid {colors.hairline}"
    height: 40px
    padding: "8px 12px 8px 12px"
  button-outline-sm:
    typography: "{typography.button}"
    textColor: "{colors.ink}"
    border: "1px solid rgba(13, 13, 13, 0.2)"
    height: 36px
    padding: "0px 16px 0px 16px"
    backgroundColor: "{colors.canvas}"
  button-text:
    typography: "{typography.body-lg}"
    textColor: "{colors.neutral-1}"
    height: 29.5938px
    padding: "6px 8px 6px 8px"
  card:
    typography: "{typography.body-lg}"
    textColor: "{colors.ink}"
    border: "1px solid rgba(235, 235, 235, 0.2)"
    padding: "28px 28px 28px 28px"
    backgroundColor: "rgba(255, 255, 255, 0.5)"
  navigation:
    typography: "{typography.body-lg}"
    textColor: "{colors.ink}"
    height: 80px
  footer:
    typography: "{typography.body-lg}"
    textColor: "{colors.on-primary}"
    padding: "48px 48px 48px 48px"
    backgroundColor: "{colors.primary}"
  link:
    typography: "{typography.body-lg}"
    textColor: "{colors.ink}"
  link-sm:
    typography: "{typography.body-lg}"
    textColor: "rgba(255, 255, 255, 0.7)"
    border: "1px solid rgba(255, 255, 255, 0.3)"
    rounded: "{rounded.full}"
states:
  link-hover:
    target: link
    state: hover
    transform: "scaleX(1)"
  other-hover:
    target: other
    state: hover
    backgroundColor: transparent
breakpoints:
  - width: 375
    containerWidth: 327
    gridColumns: 3
    navLinksVisible: 3
    menuToggleVisible: true
    headingPx: 36
    bodyPx: 16
    sectionPaddingX: 24
  - width: 768
    containerWidth: 720
    gridColumns: 3
    navLinksVisible: 3
    menuToggleVisible: true
    headingPx: 60
    bodyPx: 16
    sectionPaddingX: 24
  - width: 1024
    containerWidth: 928
    gridColumns: 4
    navLinksVisible: 4
    menuToggleVisible: true
    headingPx: 72
    bodyPx: 16
    sectionPaddingX: 48
  - width: 1280
    containerWidth: 1184
    gridColumns: 4
    navLinksVisible: 4
    menuToggleVisible: true
    headingPx: 72
    bodyPx: 16
    sectionPaddingX: 48
  - width: 1440
    containerWidth: 1344
    gridColumns: 4
    navLinksVisible: 4
    menuToggleVisible: true
    headingPx: 48
    bodyPx: 16
    sectionPaddingX: 48
coverage:
  statesFound: 61
  gradientsFound: 8
  rolesUnassigned: 2
  archetypesUnnamed: 0
  archetypesDetected: 0
  responsiveMeasured: true
  stylesheetsBlocked: true
  semanticRampDeclared: false
---

# Boutique 911 design system

```yaml
tokens:
  colors:
    primary: "#0D0D0D"
    canvas: "#FFFFFF"
    body: "#666666"
    hairline: "#EBEBEB"
    neutral-1: "#262626"
    neutral-2: "#F5F5F5"
  typography:
    display-xl:
      font-family: "Cormorant Garamond"
      font-size: "72px"
      font-weight: 400
      line-height: 1
      letter-spacing: "25.2px"
    display-lg:
      font-family: "Cormorant Garamond"
      font-size: "60px"
      font-weight: 300
      line-height: 1
      letter-spacing: "0.16px"
    display-md:
      font-family: "Cormorant Garamond"
      font-size: "48px"
      font-weight: 400
      line-height: 1
      letter-spacing: "1.2px"
    heading-xl:
      font-family: "Cormorant Garamond"
      font-size: "36px"
      font-weight: 400
      line-height: 1.11
      letter-spacing: "-0.9px"
    heading-lg:
      font-family: "Cormorant Garamond"
      font-size: "30px"
      font-weight: 400
      line-height: 1.2
      letter-spacing: "0.75px"
    heading-md:
      font-family: "Cormorant Garamond"
      font-size: "24px"
      font-weight: 400
      line-height: 1.33
      letter-spacing: "0.48px"
    heading-sm-strong:
      font-family: "Cormorant Garamond"
      font-size: "14px"
      font-weight: 500
      line-height: 1.43
      letter-spacing: "0.28px"
    heading-sm:
      font-family: "Cormorant Garamond"
      font-size: "14px"
      font-weight: 300
      line-height: 1.43
      letter-spacing: "0.35px"
    heading-xs:
      font-family: "Cormorant Garamond"
      font-size: "12px"
      font-weight: 400
      line-height: 1.33
      letter-spacing: "2.4px"
      text-transform: "uppercase"
    body-xl:
      font-family: "Cormorant Garamond"
      font-size: "20px"
      font-weight: 300
      line-height: 1.4
      letter-spacing: "0.5px"
    body-lg:
      font-family: "Inter"
      font-size: "16px"
      font-weight: 300
      line-height: 1.6
      letter-spacing: "0.16px"
    body-md-strong:
      font-family: "Inter"
      font-size: "14px"
      font-weight: 500
      line-height: 1.43
      letter-spacing: "0.16px"
    body-md:
      font-family: "Inter"
      font-size: "14px"
      font-weight: 300
      line-height: 1.43
      letter-spacing: "0.16px"
    body-sm:
      font-family: "Inter"
      font-size: "13px"
      font-weight: 300
      line-height: 1.7
      letter-spacing: "0.16px"
    body-xs:
      font-family: "Inter"
      font-size: "10px"
      font-weight: 300
      line-height: 1.6
      letter-spacing: "1.5px"
      text-transform: "uppercase"
    caption-sm-strong:
      font-family: "Inter"
      font-size: "12px"
      font-weight: 500
      line-height: 1.33
      letter-spacing: "0.3px"
    caption-sm-uppercase:
      font-family: "Inter"
      font-size: "12px"
      font-weight: 300
      line-height: 1.33
      letter-spacing: "2.4px"
      text-transform: "uppercase"
    caption-sm:
      font-family: "Inter"
      font-size: "12px"
      font-weight: 300
      line-height: 1.33
      letter-spacing: "3.6px"
      text-transform: "uppercase"
    caption-xs-strong:
      font-family: "Inter"
      font-size: "10px"
      font-weight: 500
      line-height: 1.6
      letter-spacing: "4px"
      text-transform: "uppercase"
    caption-xs:
      font-family: "Inter"
      font-size: "10px"
      font-weight: 300
      line-height: 1.6
      letter-spacing: "2px"
      text-transform: "uppercase"
    button:
      font-family: "Inter"
      font-size: "10px"
      font-weight: 500
      line-height: 1.6
      letter-spacing: "1.5px"
      text-transform: "uppercase"
  spacing:
    xxs: "4px"
    xs: "8px"
    sm: "12px"
    md: "16px"
    lg: "20px"
    xl: "24px"
    xxl: "28px"
    xxxl: "32px"
    section: "40px"
    band: "48px"
  rounded:
    none: "0px"
    full: "9999px"
  shadows:
    sm: "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px"
    md: "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px"
    lg: "rgba(0, 0, 0, 0) 0px 0px 0px 0px"
  border-widths:
    thin: "1px"
  opacity:
    disabled: 0.5
    hover-light: 0.6
    overlay-light: 0.93
    overlay-medium: 0.96
    overlay-strong: 0.99
  z-index:
    dropdown-low: 10
    dropdown: 50
    sticky: 100
    modal-low: 9998
    modal: 9999
```

## 1. Visual Theme & Atmosphere

Boutique 911 embodies refined luxury through minimalist elegance. The design system prioritizes whitespace, sophisticated typography, and restrained colour to create an aspirational yet approachable boutique aesthetic. A nearly monochromatic palette of deep black (`{colors.primary}` — `#0D0D0D`), pure white, and warm greys establishes an editorial quality reminiscent of high-end fashion and jewellery. Decorative gradients with ultra-fine opacity layers (ranging from 0.02 to 0.4) add subtle depth without visual noise. The typeface pairing of Cormorant Garamond for display and headings with Inter for body text creates a bridge between classical luxury and contemporary functionality. Every layout element—buttons, cards, navigation—adopts sharp corners (`{rounded.none}` — `0px`), reinforcing a contemporary, cut-glass precision that rejects ornament.

**Key Characteristics**

- Monochromatic brand identity with black (`#0D0D0D`) as the primary ink and accent
- Extensive use of neutral whites and greys with hairline borders (`{colors.hairline}` — `#EBEBEB`)
- Cormorant Garamond headlines with generous letter-spacing (up to `25.2px` on `{typography.display-xl}`)
- Sharp, geometric corners across all interactive and container components
- Layered micro-shadows and barely-there gradients for optical depth without weight
- High-contrast typography hierarchy spanning `10px` to `72px`
- Whitespace-driven layouts with large section gaps (`{spacing.section}` — `40px`, `{spacing.band}` — `48px`)
- Refined, editorial mood—every detail intentional, nothing decorative without purpose

## 2. Color Palette & Roles

### Primary

- **Primary Ink** (`{colors.primary}` — `#0D0D0D`): Brand accent, primary CTA fills, active states, and all primary text and headings; the dominant voice in the system

### Neutral Scale

- **Canvas** (`{colors.canvas}` — `#FFFFFF`): Default page background and primary surface; text colour on brand surfaces
- **Body** (`{colors.body}` — `#666666`): Body copy and secondary text; mid-grey for reduced emphasis
- **Hairline** (`{colors.hairline}` — `#EBEBEB`): 1px borders and fine dividers; the finest tonal separation
- **Neutral-1** (`{colors.neutral-1}` — `#262626`): Decorative—secondary neutral tone without assigned role
- **Neutral-2** (`{colors.neutral-2}` — `#F5F5F5`): Decorative—light neutral surface tone without assigned role

### Surface & Borders

The palette relies on tint, opacity, and progressive greyscale rather than chromatic variation. Cards and containers use `rgba(255, 255, 255, 0.5)` for layered transparency. Interactive elements adopt border colours derived from the hairline or brand ink, with opacity modifiers (`rgba(13, 13, 13, 0.2)`) for reduced states. No semantic error/success/warning ramp is published—see Known Gaps.

## 3. Typography Rules

### Font Family

**Primary (Display & Headings):** Cormorant Garamond (https://fonts.googleapis.com/), serif, elegant and classical.  
**Secondary (Body & UI):** Inter (https://fonts.googleapis.com/), sans-serif, neutral and readable.  
**Fallback Stack (Serif):** Georgia, Times New Roman, serif  
**Fallback Stack (Sans):** -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif

### Hierarchy

| Role                 | Font               | Size | Weight | Line Height | Letter Spacing | Notes                                                   |
| -------------------- | ------------------ | ---- | ------ | ----------- | -------------- | ------------------------------------------------------- |
| Display XL           | Cormorant Garamond | 72px | 400    | 1           | 25.2px         | Hero headline; extreme letter-spacing reinforces luxury |
| Display LG           | Cormorant Garamond | 60px | 300    | 1           | 0.16px         | Large campaign title; light weight adds elegance        |
| Display MD           | Cormorant Garamond | 48px | 400    | 1           | 1.2px          | Section hero; regular weight for balance                |
| Heading XL           | Cormorant Garamond | 36px | 400    | 1.11        | -0.9px         | Tight tracking on large heading; dramatic tightness     |
| Heading LG           | Cormorant Garamond | 30px | 400    | 1.2         | 0.75px         | Major section heading                                   |
| Heading MD           | Cormorant Garamond | 24px | 400    | 1.33        | 0.48px         | Card heading; closer line-height                        |
| Heading SM Strong    | Cormorant Garamond | 14px | 500    | 1.43        | 0.28px         | Small emphasis heading; increased weight                |
| Heading SM           | Cormorant Garamond | 14px | 300    | 1.43        | 0.35px         | Secondary label heading                                 |
| Heading XS           | Cormorant Garamond | 12px | 400    | 1.33        | 2.4px          | Uppercase label; tight tracking                         |
| Body XL              | Cormorant Garamond | 20px | 300    | 1.4         | 0.5px          | Large body text or intro paragraph                      |
| Body LG              | Inter              | 16px | 300    | 1.6         | 0.16px         | Primary body copy; excellent legibility                 |
| Body MD Strong       | Inter              | 14px | 500    | 1.43        | 0.16px         | Emphasis within body; medium weight                     |
| Body MD              | Inter              | 14px | 300    | 1.43        | 0.16px         | Standard body; label text                               |
| Body SM              | Inter              | 13px | 300    | 1.7         | 0.16px         | Secondary copy; tallest line-height for comfort         |
| Body XS              | Inter              | 10px | 300    | 1.6         | 1.5px          | Micro text; uppercase variant available                 |
| Caption SM Strong    | Inter              | 12px | 500    | 1.33        | 0.3px          | Small caption; bold emphasis                            |
| Caption SM Uppercase | Inter              | 12px | 300    | 1.33        | 2.4px          | Small caption; uppercase with spacing                   |
| Caption SM           | Inter              | 12px | 300    | 1.33        | 3.6px          | Uppercase caption; looser letter-spacing                |
| Caption XS Strong    | Inter              | 10px | 500    | 1.6         | 4px            | Tiny uppercase strong; extremely spaced                 |
| Caption XS           | Inter              | 10px | 300    | 1.6         | 2px            | Tiny uppercase caption                                  |
| Button               | Inter              | 10px | 500    | 1.6         | 1.5px          | CTA text; uppercase, compact                            |

### Principles

- **Serif for prestige, sans for clarity:** Cormorant Garamond (serif) conveys editorial luxury in headlines; Inter (sans) ensures body and UI readability.
- **Letter-spacing as expression:** Display sizes employ dramatic spacing (`25.2px` on XL display, `−0.9px` on tight headings) to set mood; body text remains neutral (`0.16px`).
- **Light weights for elegance:** Most body and heading text use weight 300 (light), reserving 400 and 500 for emphasis and buttons.
- **Uppercase for affordance:** Captions and buttons employ `text-transform: uppercase` with spacing (`1.5px–4px`) to signal interaction and hierarchy.
- **Line-height consistency:** Headings cluster around 1–1.43; body text rises to 1.6–1.7 for readability; tighter display headlines (1) preserve compact luxury.

## 4. Component Stylings

### Buttons

**Primary Button**

- Background: `rgba(13, 13, 13, 0.9)` (near-opaque black)
- Text Colour: `#FFFFFF` (white)
- Padding: `10px 0px` (compact vertical, full-width or flex)
- Border: `0px` (none)
- Border Radius: `{rounded.none}` (`0px`)
- Height: `36px`
- Width: `188px` (typical; may flex)
- Font: `{typography.button}` (`10px` Inter, weight 500, uppercase, `1.5px` letter-spacing)
- Line Height: `16px`
- Box Shadow: `none`
- **Usage:** Primary call-to-action; dominant affordance

**Outline Button**

- Background: `rgba(0, 0, 0, 0)` (transparent)
- Text Colour: `#0D0D0D` (primary ink)
- Border: `1px solid {colors.hairline}` (`#EBEBEB`)
- Border Radius: `{rounded.none}` (`0px`)
- Padding: `8px 12px`
- Height: `40px`
- Font: `{typography.body-sm}` (`12px` Inter, weight 300, `0.16px` letter-spacing)
- Line Height: `16px`
- Box Shadow: `none`
- **Usage:** Secondary action; reduced visual weight

**Outline Small Button**

- Background: `#FFFFFF` (white)
- Text Colour: `#0D0D0D` (primary ink)
- Border: `1px solid rgba(13, 13, 13, 0.2)` (soft black)
- Border Radius: `{rounded.none}` (`0px`)
- Padding: `0px 16px`
- Height: `36px`
- Width: `155px`
- Font: `{typography.button}` (`10px` Inter, weight 500, uppercase, `1.5px` letter-spacing)
- Line Height: `16px`
- Box Shadow: `none`
- **Usage:** Tertiary or compact action; minimal treatment

**Text Button**

- Background: `rgba(0, 0, 0, 0)` (transparent)
- Text Colour: `#262626` (neutral-1)
- Border: `0px` (none)
- Border Radius: `{rounded.none}` (`0px`)
- Padding: `6px 8px`
- Height: `29.5938px` (auto-fit)
- Font: `{typography.body-lg}` (`16px` Inter, weight 300, `0.16px` letter-spacing)
- Line Height: `25.6px`
- Box Shadow: `none`
- **Usage:** Inline text link or subtle action; no border or fill

### Cards & Containers

**Default Card**

- Background: `rgba(255, 255, 255, 0.5)` (semi-transparent white)
- Text Colour: `#0D0D0D` (primary ink)
- Border: `1px solid rgba(235, 235, 235, 0.2)` (ultra-fine hairline with opacity)
- Border Radius: `{rounded.none}` (`0px`)
- Padding: `28px` (equal on all sides)
- Width: `300px` (typical card width)
- Height: `255.375px` (auto or fixed in layout)
- Font: `{typography.body-lg}` (`16px` Inter, weight 300, `0.16px` letter-spacing)
- Line Height: `25.6px`
- Box Shadow: `none` (depth via layered backgrounds and opacity gradients, not shadow)
- **Usage:** Product showcase, testimonial, or content container; minimal, transparent treatment

### Navigation

**Default Navigation Bar**

- Background: `rgba(0, 0, 0, 0)` (transparent; inherits page background or floats over)
- Text Colour: `#0D0D0D` (primary ink)
- Border: `0px` (none)
- Border Radius: `{rounded.none}` (`0px`)
- Padding: `0px` (full-width stretching; internal items spaced separately)
- Height: `80px` (fixed)
- Width: `1440px` (or 100% in responsive context)
- Font: `{typography.body-lg}` (`16px` Inter, weight 300, `0.16px` letter-spacing)
- Line Height: `25.6px`
- Box Shadow: `none`
- **Hover State:** Links may transform; nav items may change border colour to a nav-specific hover variable
- **Usage:** Primary header; logo left, nav links centre/right, icon buttons right

### Footer

**Default Footer**

- Background: `#0D0D0D` (primary ink; full invert)
- Text Colour: `#FFFFFF` (white; inverted)
- Border: `0px` (none)
- Border Radius: `{rounded.none}` (`0px`)
- Padding: `{spacing.band}` (`48px`)
- Height: `768px` (tall, multi-row content)
- Width: `1440px` (full width)
- Font: `{typography.body-lg}` (`16px` Inter, weight 300, `0.16px` letter-spacing)
- Line Height: `25.6px`
- Box Shadow: `none`
- **Usage:** Site footer; links, copyright, contact; dark inversion creates strong visual closure

### Links

**Default Link (Body)**

- Background: `rgba(0, 0, 0, 0)` (transparent)
- Text Colour: `#0D0D0D` (primary ink)
- Border: `0px` (none; underline via text-decoration or border-bottom if needed)
- Border Radius: `{rounded.none}` (`0px`)
- Padding: `0px` (inline)
- Font: `{typography.body-lg}` (`16px` Inter, weight 300, `0.16px` letter-spacing)
- Line Height: `25.6px`
- Box Shadow: `none`
- **Hover State:** `transform: scaleX(1)` or text-decoration change; may scale or underline
- **Usage:** Inline hyperlinks within body text

**Default Small Link (Icon/Social)**

- Background: `rgba(0, 0, 0, 0)` (transparent)
- Text Colour: `rgba(255, 255, 255, 0.7)` (semi-transparent white; for use on dark backgrounds)
- Border: `1px solid rgba(255, 255, 255, 0.3)` (fine white border with opacity)
- Border Radius: `{rounded.full}` (`9999px`; pill-shaped)
- Padding: `0px` (content is centered; 40x40px container)
- Height: `40px`
- Width: `40px`
- Font: `{typography.body-lg}` (`16px` Inter, weight 300, `0.16px` letter-spacing)
- Line Height: `25.6px`
- Box Shadow: `none`
- **Usage:** Footer social icon links or compact navigation; pill shape differentiates from main nav

## 5. Layout Principles

### Spacing System

The spacing scale is built on a `4px` base unit (`{spacing.xxs}`), with semantic buckets for UI density and section composition:

- **Micro spacing** (`{spacing.xxs}` `4px`, `{spacing.xs}` `8px`, `{spacing.sm}` `12px`): Padding within buttons, caption gaps, checkbox/radio spacing
- **Standard UI** (`{spacing.md}` `16px`): Default padding within cards, input fields, and standard components
- **Component gaps** (`{spacing.lg}` `20px`, `{spacing.xl}` `24px`): Margin between card groups, heading + body combos
- **Section breaks** (`{spacing.section}` `40px`): Gap between major content sections
- **Band spacing** (`{spacing.band}` `48px`): Large section padding (top/bottom) for hero and content bands

**Context & Usage:**

- Horizontal padding on sections: `{spacing.section}` (`40px`) at standard viewports, `{spacing.band}` (`48px`) on larger screens
- Margin between stacked cards or components: `{spacing.xl}` (`24px`)
- Padding inside card: `{spacing.xxl}` (`28px`)
- Internal button padding (vertical): `{spacing.sm}` (`12px`) to `{spacing.md}` (`16px`)

### Grid & Container

- **Max Container Width:** `1440px` (at 1440px viewport); `1280px` (at 1280px); `1024px` (at 1024px and below)
- **Column Count:** 4 columns at `1024px` and above; 3 columns at `768px`; 3 columns at mobile (`375px`)
- **Content Column Width:**
  - `375px` viewport → `327px` content (24px section padding × 2)
  - `768px` viewport → `720px` content (24px section padding × 2)
  - `1024px` viewport → `928px` content (48px section padding × 2)
  - `1280px+` viewport → `1184px–1344px` content (48px section padding × 2)

- **Section Padding (Horizontal):** `24px` on mobile and tablet; `48px` on desktop
- **Grid Gutters:** Consistent internal spacing within multi-column layouts (typically `{spacing.xl}` `24px`)

### Whitespace Philosophy

Whitespace is not absence—it is structure. Large, intentional gaps separate major sections (`{spacing.band}` `48px` vertical), directing the eye through content sequentially. Cards and containers are set within expansive white or light-grey backgrounds, creating breathing room that conveys luxury and editorial focus. Transparency in card backgrounds (`rgba(255, 255, 255, 0.5)`) layered over white further abstracts content, emphasizing form over density. No component packs tightly against another; negative space is as intentional as the mark.

### Border Radius Scale

- `{rounded.none}` = `0px`: All standard buttons, cards, navigation, footer. Sharp corners define the system's contemporary, geometric precision.
- `{rounded.full}` = `9999px`: Social/icon links only (small link components). The pill shape signals compact secondary interaction.

**Per Component Role:**

- Image: `0px` (sharp, clean presentation)
- Card: `0px` (architectural, flat)
- Button (all variants): `0px` (geometric consistency)
- Social link: `9999px` (distinctive, compact)

### Border Widths

- `thin` (`1px`): Card borders, outline button borders, fine dividers. Used throughout for hairline separation without visual weight.

**Where Applied:**

- Outline button border: `1px solid {colors.hairline}`
- Card border: `1px solid rgba(235, 235, 235, 0.2)` (thin with opacity)
- Small icon link border: `1px solid rgba(255, 255, 255, 0.3)` (thin on dark background)

## 6. Depth & Elevation

The system employs a **layered-micro** elevation strategy: depth emerges from surface-colour changes, opacity modulation, and decorative gradients rather than traditional box-shadows. Where shadows do exist, they are near-transparent multi-layer stacks.

| Level        | Treatment                                                                    | Use                                                          |
| ------------ | ---------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Flat         | No shadow; solid background                                                  | Buttons, text links, card borders                            |
| Micro (sm)   | `rgba(0, 0, 0, 0) 0px 0px 0px 0px` (none)                                    | Lightweight UI; buttons default                              |
| Subtle (md)  | `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px` | Hover states; rarely used; reserved for primary CTA emphasis |
| Overlay (lg) | `rgba(0, 0, 0, 0) 0px 0px 0px 0px` (none; custom treatment)                  | Hero overlays; pure gradients instead                        |

**Shadow Philosophy:**  
The site avoids drop-shadow elevation, preferring layered transparency and colour modulation. Depth comes from:

- Translucent container backgrounds (`rgba(255, 255, 255, 0.5)` cards over white or light surfaces)
- Opacity gradients stacked on sections (see **Gradients** below)
- Z-index stacking for structural hierarchy (modals, sticky nav, dropdowns)

### Opacity Levels

The system uses discrete opacity values to control visual prominence and interaction affordance:

- `100%` (`1.00`): Solid, full strength; primary text, brand ink, opaque backgrounds
- `96%` (`0.96`): Near-solid overlay; subtle scrim
- `99%` (`0.99`): Nearly solid; button fill with slight transparency
- `93%` (`0.93`): Light overlay; subtle content dimming
- `60%` (`0.60`): Medium transparency; icon or secondary label tint
- `50%` (`0.50`): Half-transparent; disabled state hint

**Applied Contexts:**

- Card background: `rgba(255, 255, 255, 0.5)` (50% white opacity over base)
- Button fill (primary): `rgba(13, 13, 13, 0.9)` (90% black; near-solid)
- Small button border (light): `rgba(255, 255, 255, 0.3)` (30% white on dark)
- Outline button border: `rgba(13, 13, 13, 0.2)` (20% black softness)
- Gradient overlays: ranges from 0.02 (barely visible) to 0.4 (strong tint)

### Z-index / Layering

A flat stacking order ensures predictable overlay hierarchy:

| Layer               | Z-index      | Use                                      |
| ------------------- | ------------ | ---------------------------------------- |
| Base / Body         | 1 (implicit) | Page content, cards, standard components |
| Dropdown (low)      | 10           | Menus that do not overlap modals         |
| Dropdown (standard) | 50           | Navigation dropdowns, popovers           |
| Sticky              | 100          | Fixed header, persistent nav bar         |
| Modal (low)         | 9998         | Modal backdrop or lower-stacking modal   |
| Modal (standard)    | 9999         | Primary modal, highest on-page layer     |

**Application:**  
Sticky navigation (`z-index: 100`) floats above page content but below modals. Modals (`z-index: 9998–9999`) float above everything else, ensuring user focus. Dropdowns (`z-index: 10–50`) sit between base and sticky to appear in nav context.

### Decorative Gradients

The system layered micro-opacity gradients across hero and section backgrounds for subtle optical depth:

- **Hero Radial:** `radial-gradient(60% 50%, rgba(13, 13, 13, 0.02), rgba(0, 0, 0, 0))` — near-invisible radial vignette (2% black)
- **Hero Linear (Vertical):** `linear-gradient(rgba(255, 255, 255, 0.4), rgba(0, 0, 0, 0), rgba(255, 255, 255, 0.7))` — soft white-to-white shimmer
- **Hero Linear (Horizontal):** `linear-gradient(to right, rgba(255, 255, 255, 0.2), rgba(0, 0, 0, 0), rgba(255, 255, 255, 0.2))` — edge-lit shimmer
- **Section Diagonal:** `linear-gradient(135deg, rgba(0, 0, 0, 0) 40%, rgba(255, 255, 255, 0.1) 50%, rgba(0, 0, 0, 0) 60%)` — subtle diagonal highlight
- **Section Fade (Top):** `linear-gradient(to top, rgba(13, 13, 13, 0.15), rgba(0, 0, 0, 0), rgba(0, 0, 0, 0))` — dark fade-in from bottom
- **Section Blend (Vertical):** `linear-gradient(rgb(255, 255, 255), rgba(245, 245, 245, 0.1), rgb(255, 255, 255))` — tonal fade
- **Section Dark Gradient:** `linear-gradient(rgb(13, 13, 13), rgb(102, 102, 102))` — dark-to-grey directional fill
- **Section Fade (Strong):** `linear-gradient(to top, rgba(13, 13, 13, 0.4), rgba(0, 0, 0, 0), rgba(0, 0, 0, 0))` — stronger dark vignette

These gradients are layered and composited to create barely-perceptible depth, enhancing luxury and editorial refinement without introducing visible artifacting.

## 7. Do's and Don'ts

### Do

- **Embrace sharp corners and geometric forms.** All primary components (buttons, cards, navigation) use `0px` border-radius. The flat, cut-glass aesthetic is non-negotiable.
- **Use letter-spacing as tonal control.** Display headlines (72px) deploy `25.2px` tracking for maximum grandeur; body text remains at `0.16px` for readability. Adjust tracking per role, not globally.
- **Layer transparency for depth.** Build card and overlay depth through opacity and semi-transparent backgrounds (`rgba(...)` with 0.2–0.5 alpha), not box-shadows. One exception: hover states may employ subtle `md` shadow (`0px 10px 15px -3px`).
- **Respect the whitespace grid.** Sections are separated by `{spacing.band}` (`48px`) on desktop, `{spacing.section}` (`40px`) on smaller screens. Never compress sections below these values.
- **Adopt Cormorant Garamond for prestige hierarchy.** Use it for all `{typography.display-*}` and `{typography.heading-*}` roles (12px and above) to establish editorial authority.
- **Mix serif and sans strategically.** Cormorant for heads (luxury, editorial), Inter for body and UI (clarity, function). Do not reverse or randomize.
- **Use uppercase typography for affordance.** Buttons, captions, and small labels use `text-transform: uppercase` with increased letter-spacing to signal interaction.
- **Keep primary CTA fill near-opaque.** Primary buttons use `rgba(13, 13, 13, 0.9)` (not `1.0`), preserving slight transparency to harmonize with the system's layered aesthetic.
- **Make social/icon links pill-shaped.** Small links in footer use `{rounded.full}` (`9999px`) to visually distinguish them from geometric button patterns.

### Don't

- **Do not add rounded corners to standard buttons or cards.** They must remain `0px` for geometric consistency.
- **Do not use semantic colours (error red, success green, warning yellow).** The site does not declare these; stick to the monochromatic palette. If status indication is needed, reserve it for future design expansion.
- **Do not exceed `25.2px` letter-spacing outside display contexts.** Tracking on headings is always smaller (`−0.9px` to `2.4px`) unless creating hero emphasis.
- **Do not mix Cormorant and Inter at the same size/role.** Serif is for display/headings; sans is for body/UI. Never use Cormorant for `{typography.body-*}` or Inter for `{typography.display-*}`.
- **Do not rely on box-shadows for depth in standard components.** Shadows are reserved for rare hover or modal contexts. Use colour and opacity layering instead.
- **Do not compress section margins below `{spacing.section}` (`40px`) or `{spacing.band}` (`48px`).** Whitespace is intentional; removing it breaks the system's breathing room and luxury perception.
- **Do not invert the black/white hierarchy casually.** The footer is the only major surface that inverts (black background, white text). Do not apply dark backgrounds to arbitrary sections.
- **Do not vary button padding from the extracted values.** Primary buttons are `10px 0px` (compact); outline buttons are `8px 12px`; deviate only with explicit design intent.
- **Do not abbreviate or omit letter-spacing on display and caption text.** The ultra-tight and ultra-loose tracking values are signature; approximating them ruins the editorial polish.
- **Do not render components with rounded corners in hover/active states** if they are sharp in the default. Maintain border-radius consistency across state variations.

## 8. Responsive Behavior

### Breakpoints

| Breakpoint       | Viewport Width | Content Column | Grid Columns | Nav Links Visible | Menu Toggle | Display Heading | Body Font | Section Padding-X | Key Changes                                                                 |
| ---------------- | -------------- | -------------- | ------------ | ----------------- | ----------- | --------------- | --------- | ----------------- | --------------------------------------------------------------------------- |
| Mobile           | 375px          | 327px          | 3            | 3                 | yes         | 36px            | 16px      | 24px              | Compact layout; heading sized down to medium; full-width cards              |
| Tablet           | 768px          | 720px          | 3            | 3                 | yes         | 60px            | 16px      | 24px              | Content expands; heading grows to display-lg; same column count             |
| Desktop (small)  | 1024px         | 928px          | 4            | 4                 | yes         | 72px            | 16px      | 48px              | Section padding increases to 48px; heading reaches full 72px; 4-column grid |
| Desktop (large)  | 1280px         | 1184px         | 4            | 4                 | yes         | 72px            | 16px      | 48px              | Further content expansion; column count stable                              |
| Desktop (xlarge) | 1440px         | 1344px         | 4            | 4                 | yes         | 48px            | 16px      | 48px              | Display heading scales back to 48px at extreme width (editorial balance)    |

**Transition Strategy:**

- At all breakpoints, nav links remain visible (no collapse to hamburger); menu toggle is always present but may not be active.
- Section padding doubles from `24px` to `48px` between tablet (`768px`) and desktop small (`1024px`).
- Column count increases from 3 to 4 at the desktop small breakpoint.
- Display heading (`{typography.display-xl}`) reaches maximum size at `1024px` and is scaled back slightly at `1440px` to maintain editorial proportion.

### Touch Targets

All interactive elements are sized for touch accuracy (minimum 40×40px for pointers, 48×48px recommended for fingers on mobile):

- **Primary Button:** `36px` height (text triggers expand hit area via padding)
- **Outline Button:** `40px` height
- **Small Icon Link:** `40×40px` (exact social button size)
- **Navigation Links:** 80px height (full nav bar); individual links sized for finger targeting
- **Footer Links:** `{typography.body-lg}` text with adequate line-height (`1.6`) and vertical margin for comfortable tapping

All buttons include a minimum horizontal padding of `8px–16px` to prevent cramping on narrow screens.

### Collapsing Strategy

- **Mobile (375px):** Content uses single or dual-column layouts; cards stack vertically; section padding compresses to `24px`; hero heading scales to `36px` (mid-size); nav items may scroll horizontally if needed.
- **Tablet (768px):** Two-to-three column layouts appear; section padding remains `24px`; heading grows to `60px`; full horizontal content breathing room.
- **Desktop (1024px+):** Four-column grid activates; section padding increases to `48px`; display heading reaches `72px`; layout stabilizes with max-width container.

**Specific Adaptations:**

- Button widths: Fixed widths (e.g., `188px` primary, `209px` outline) flex to available space or remain fixed in grid cells; never truncate text.
- Card widths: Cards are fluid within grid columns; at mobile, they expand to fill column width.
- Whitespace: Section gaps (`{spacing.band}` `48px`) remain stable on desktop; on mobile/tablet, reduce proportionally to `{spacing.section}` `40px` to preserve hierarchy without waste.

## 9. Agent Prompt Guide

### Quick Color Reference

- **Primary CTA & Brand Accent:** Primary Ink (`{colors.primary}` — `#0D0D0D`); use in buttons, headings, and dominant text
- **Background / Canvas:** Canvas (`{colors.canvas}` — `#FFFFFF`); default page surface
- **Body Copy:** Body (`{colors.body}` — `#666666`); secondary, reduced-emphasis text
- **Fine Borders & Dividers:** Hairline (`{colors.hairline}` — `#EBEBEB`); 1px separators
- **Footer / Inversion:** Primary Ink (`#0D0D0D`) fills footer background; pair with white text
- **Decorative / Unassigned:** Neutral-1 (`#262626`), Neutral-2 (`#F5F5F5`) — no primary role; use sparingly or reserve for future expansion

### Iteration Guide

1. **Start with the primary ink (`#0D0D0D`) for all headings and CTAs.** It is the brand voice. Body text uses `#666666` for warmth without harshness.
2. **Apply sharp corners (`0px` border-radius) to all buttons and cards.** The only exception: small icon/social links in footer use `9999px` (pill shape).
3. **Use Cormorant Garamond with generous letter-spacing for display headlines.** At 72px, deploy `25.2px` tracking. Scale letter-spacing down proportionally for smaller heading roles (e.g., `−0.9px` on 36px headings).
4. **Switch to Inter sans-serif for body copy and UI text.** Light weight (300) is default; use 500 (medium) for button labels and captions only.
5. **Build depth through layered transparency and colour shifts, not shadows.** Cards use `rgba(255, 255, 255, 0.5)` backgrounds. Rare hover shadows employ `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px`.
6. **Separate major sections with `{spacing.band}` (`48px`) vertical gap on desktop, `{spacing.section}` (`40px`) on mobile.** This whitespace sets the editorial tone.
7. **Render all button variants in the 10px Inter font with uppercase text-transform and `1.5px` letter-spacing.** Primary buttons are `rgba(13, 13, 13, 0.9)` fill; outline buttons are transparent with `#EBEBEB` border.
8. **Keep layouts within max-width containers:** 1440px at full size, scaling down to 1024px for desktop small and 768px for tablet.
9. **At mobile (375px), reduce section padding to `24px`, scale display heading to 36px, and use 3-column grid or single column.** At 1024px+, increase padding to 48px, use 4-column grid, and scale heading to 72px.
10. **Invert the footer only:** Black background (`#0D0D0D`), white text (`#FFFFFF`), pill-shaped icon links (`{rounded.full}` `9999px`). Everything else uses white backgrounds and black text.

## 10. Known Gaps

- **Semantic colour roles (error, success, warning, info) are not published** by the site. The extraction detected only primary, neutral, and decorative colours. If status indication is needed in future, reserve it for explicit design addition.
- **Interaction states for most components are inferred from stylesheet declarations but not exhaustively verified** across all UI patterns. Hover and focus states for inputs, custom form controls, and complex widgets may exist on surfaces not captured during extraction.
- **No dark-mode theme or colour variant** was detected or measured. The system operates in a single light theme; any dark-mode implementation would require separate token definition.
- **Two colours (Neutral-1 `#262626`, Neutral-2 `#F5F5F5`) were extracted but have no assigned semantic role.** They appear as decorative or context-specific variants; their exact use case is not documented in the active UI.
- **Cross-origin stylesheets were not fully readable** during extraction, so CSS-declared interaction details (e.g., transitions, transforms on specific elements) may be incomplete.
- **Authentication-gated surfaces** (account pages, checkout, etc.) were not visited, so components or colour treatments behind login may differ from this documented system.
- **Animation, timing, and motion properties** are not recorded in this document. Hover transforms are noted but durations and easing curves were not extracted.
- **Microinteractions, tooltips, and advanced UI patterns** (e.g., popovers, advanced form validation) may exist but were not observed in the measurement phase.
- **Typography on dynamic or framework-rendered content** (e.g., JavaScript-inserted text, CMS blocks) may deviate from the core hierarchy if not explicitly styled.

---

For implemented values, see the storefront components and src/styles.css.

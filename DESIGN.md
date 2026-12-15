---
name: "LocaMais Equipamentos & Armazém"
description: "Industrial dispatch manifest and technical catalog uniting construction machinery rental and warehouse supplies for Recife and RMR."
colors:
  carbon: "#101012"
  carbon-elevated: "#18181c"
  carbon-border: "#2c2c33"
  surface-white: "#ffffff"
  manifest-paper: "#f4f4f6"
  bay-tint: "#ececf0"
  hairline: "#dadae2"
  ink-muted: "#494952"
  on-dark-muted: "#d0d0d8"
  signal-red: "#e30606"
  signal-red-deep: "#be0404"
  signal-red-ink: "#b80404"
  signal-red-on-dark: "#ff7c7c"
typography:
  display:
    fontFamily: "Barlow, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.2rem, 3.8vw, 3.55rem)"
    fontWeight: 900
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Barlow, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.75rem, 2.9vw, 2.55rem)"
    fontWeight: 900
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Barlow, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.15rem, 1.7vw, 1.38rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Montserrat, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.62
    letterSpacing: "0em"
  label:
    fontFamily: "Montserrat, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.04em"
rounded:
  xs: "2px"
  sm: "4px"
  md: "4px"
  lg: "6px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "24px"
  section-y: "clamp(56px, 7vw, 96px)"
  container-max: "1220px"
components:
  button-primary:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.signal-red-deep}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.carbon}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.surface-white}"
  button-light:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
    height: "48px"
  button-light-hover:
    backgroundColor: "{colors.manifest-paper}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.signal-red-ink}"
    padding: "4px 0"
    height: "36px"
  badge-locacao:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.xs}"
    padding: "4px 10px"
    typography: "{typography.label}"
  badge-armazem:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.xs}"
    padding: "4px 10px"
    typography: "{typography.label}"
  badge-bay:
    backgroundColor: "{colors.bay-tint}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.xs}"
    padding: "4px 10px"
    typography: "{typography.label}"
  card-sheet:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.md}"
    padding: "20px"
  input-field:
    backgroundColor: "{colors.manifest-paper}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.sm}"
    padding: "9px 12px"
    height: "42px"
  drawer-panel:
    backgroundColor: "{colors.manifest-paper}"
    textColor: "{colors.carbon}"
    width: "460px"
  header-bar:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.surface-white}"
    height: "72px"
  dispatch-board:
    backgroundColor: "{colors.carbon-elevated}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.lg}"
    padding: "14px 16px 16px"
---

# Design System: LocaMais Equipamentos & Armazém

## Overview

**Creative North Star: "Urban Yard Dispatch Manifest"**

LocaMais translates the real-world cadence of an urban construction yard and supply warehouse into a high-contrast digital requisition manifest. Anchored in the official `L+ LOCAMAIS EQUIPAMENTOS` brandkit (`#101012` carbon, `#ffffff` pure white, and `#e30606` signal red), the visual architecture pairs dark dispatch zones—the sticky header, hero load simulator, preventive maintenance anchor band, and footer—with crisp white specification sheets resting on a cool mineral paper ground (`#f4f4f6`) engineered for sunlight readability on job sites and rapid scanning on office desktops.

Every structural choice prioritizes specification clarity and zero-friction assembly of a unified WhatsApp quote manifest (*Romaneio*). Instead of generic SaaS gradients, glossy hero banners over passive card grids, soft ambient shadows at rest, or fabricated pricing and testimonials, the interface separates rental machinery (*Locação*) from hardware and PPE consumables (*Armazém*) through disciplined color coding, depot bay and corridor codes (`BAIA A1`–`D2`, `CORREDOR E1`–`E5`), tabular technical tables, and persistent manifest controls.

**Key Characteristics:**
- High-contrast dual polarity: `#101012` carbon dispatch bands alternate deliberately with `#ffffff` specification sheets and `#f4f4f6` manifest paper surfaces.
- Single chromatic accent discipline: `#e30606` Signal Red commands primary WhatsApp conversions, active structural states, and the Locação stream, with `#b80404` and `#ff7c7c` safeguarding WCAG AA text legibility across light and dark grounds.
- Tight mechanical geometry: `2px`–`4px` corner radii (`6px` cap on the hero simulator) bounded by `1px` hairlines (`#dadae2` and `#2c2c33`), eliminating decorative pillowiness.
- Brandkit geometric heritage: the skewed `L+` chamfered outline motif (`skewX(-9)`) anchors dark and red bands behind typography without encroaching on specification density.
- Tabular specification discipline: voltage, capacity, bay codes, SKU identifiers, and live manifest counters use `tabular-nums` alignment inside clean hairline-divided `<dl>` rows.

## Colors

A stark industrial palette built strictly on carbon, mineral white, and one high-visibility signal red accent, tuned with dedicated light-ground and dark-ground red ink tokens to guarantee contrast in outdoor sunlight.

### Primary
- **Signal Red** (`#e30606`): Brandkit primary accent reserved for primary WhatsApp/CTA button fills, `Locação` stream badges, active equipment catalog filter pills, focus outlines, text selection highlight, and `2px`–`3px` horizontal band dividers.
- **Signal Red Deep** (`#be0404`): Hover fill state for primary red buttons and the full-bleed bottom `CtaBanner` section background holding crisp `#ffffff` typography and inverted white/carbon buttons.
- **Signal Red Ink** (`#b80404`): Accessible AA red ink for inline ghost action links, bay/corridor accent numbers, destructive `Remover` triggers, operational step labels, and contact icons on `#ffffff` and `#f4f4f6` surfaces.
- **Signal Red on Dark** (`#ff7c7c`): High-luminance light red ink for uppercase operational `<dt>` labels and checklist icons set directly on `#101012` carbon backgrounds.

### Neutral
- **Carbon** (`#101012`): Brandkit black canvas and primary ink; grounds the sticky header, hero dispatch section, operational anchor band, drawer header, footer, `Armazém` stream badges, and primary light-surface headings and body text.
- **Carbon Elevated** (`#18181c`): Elevated dark surface for the hero `Simulador rápido de carga` board, dark search inputs, maintenance pillar cards, dark preview copy button, and secondary header/footer interactive pills.
- **Carbon Border** (`#2c2c33`): `1px` hairline structural borders, dividers, and select/button frames inside `#101012` and `#18181c` dark bands.
- **Surface White** (`#ffffff`): Crisp light specification-sheet surface for equipment cards, warehouse cards, workspace panels, white catalog bands, secondary light hero buttons, and primary text on dark surfaces.
- **Manifest Paper** (`#f4f4f6`): Cool mineral page ground for `<body>`, alternating catalog sections, form inputs, default filter chips, and the slide-over `QuoteDrawer` body.
- **Bay Tint** (`#ececf0`): Subtle muted gray fill for depot bay/corridor badges (`.stream-badge--bay`), line-card media placeholders, and compact quantity stepper buttons.
- **Hairline** (`#dadae2`): Universal `1px` light-surface structural divider separating card borders, `<dl>` spec rows, operational strip columns, and section headers.
- **Ink Muted** (`#494952`): Secondary neutral ink on light grounds for section descriptions, application summaries, `<dt>` spec labels, and muted status captions.
- **On Dark Muted** (`#d0d0d8`): Secondary light-gray ink on `#101012` and `#18181c` surfaces for inactive header nav links, hero lead copy, breadcrumbs, and footer metadata.

### Named Rules
**The Stream Color Split Rule.** On every surface where rental machinery and warehouse consumables coexist—cards, hero simulator rows, the slide-over drawer, and the quote workspace—`Locação` tags take `#e30606` Signal Red with `#ffffff` ink while `Armazém` tags take `#101012` Carbon (or `#ffffff` on dark simulator rows) with contrasting ink, ensuring mixed loads never blur together.

**The Light-Ground AA Ink Rule.** Never use raw Brandkit red `#e30606` for body text, ghost links, or small labels on `#ffffff` or `#f4f4f6` surfaces; route all light-ground red text and icons through `#b80404` (`--color-red-ink`) and all dark-ground red labels through `#ff7c7c` (`--color-red-on-dark`), preserving `#e30606` for solid fills, borders, and focus rings.

**The Carbon Anchor Band Rule.** Reserve `#101012` full-width bands for structural framing—navigation, page heroes, preventive maintenance proof, and footer—leaving dense catalog grids on `#ffffff` and `#f4f4f6` grounds so technical specifications remain effortless to scan outdoors.

## Typography

**Display / Body Fonts:** `Barlow` (self-hosted `.woff2` weights `600`, `700`, `800`, and `900`) paired with `Montserrat` (self-hosted variable `.woff2` weights `400`–`800`), supplemented strictly by `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` inside the WhatsApp plain-text manifest `<pre>` block on `/orcamento`. Pinned directly by the official `Brandkit Locamais`, `Barlow` delivers tight-tracked industrial authority in display headings while `Montserrat` holds high geometric x-height across compact spec tables, filter buttons, and form controls.

### Hierarchy
- **Display** (`Barlow` `900`, `clamp(2.2rem, 3.8vw, 3.55rem)`, line-height `1.04`, tracking `-0.02em`, `text-wrap: balance`, `max-width: 15ch` in hero): Page-level `<h1>` titles across home and inner route heroes.
- **Headline** (`Barlow` `900`, `clamp(1.75rem, 2.9vw, 2.55rem)`, line-height `1.04`, tracking `-0.02em`, `text-wrap: balance`): Primary `<h2>` section headings and full-bleed CTA banner headings.
- **Title** (`Barlow` `800`, `clamp(1.15rem, 1.7vw, 1.38rem)`, line-height `1.15`, tracking `-0.02em`): Card titles (`<h3>` in equipment, warehouse, line, sector, pillar, and step cards), operational strip callouts (`1.15rem`), and workspace panel headers (`1.32rem`).
- **Body** (`Montserrat` `500`, `1rem` base / `0.86rem`–`0.98rem` card and hero copy, line-height `1.62`, `max-width: 66ch`, `text-wrap: pretty`): Lead paragraphs, technical application notes, FAQ answers, and legal guidelines.
- **Label** (`Montserrat` `700`–`800`, `0.72rem`–`0.85rem`, line-height `1.2`, tracking `0.04em`–`0.08em`, uppercase on stream badges, hero fact `<dt>` labels, footer column `<h2>` headers, and step order tags): High-clarity UI controls, filter pills, nav links (`0.875rem`), and tabular codes.

### Named Rules
**The Tabular Spec Lock Rule.** Apply `font-variant-numeric: tabular-nums` (`.tabular`) to every machine SKU (`LOC-101`), warehouse item code (`ARM-201`), bay/corridor identifier (`BAIA A1`, `CORREDOR E1`), electrical/capacity rating, quantity stepper value, and live `Romaneio` counter badge so columns and counts never jitter during live updates.

## Layout

Content spans a centered fluid container (`min(1220px, calc(100% - 40px))`, tightening to `min(100% - 28px, 760px)` at `<= 860px`) and alternates cleanly between `#101012` carbon, `#ffffff` white, and `#f4f4f6` manifest paper bands padded vertically at `clamp(56px, 7vw, 96px)` (`clamp(24px, 3vw, 38px)` in the compact home hero and `clamp(32px, 5vw, 56px)` on inner page heroes). Major catalog bands open with an asymmetric two-column `.section-header` (`minmax(0, 1.25fr)` title column beside `minmax(260px, 0.75fr)` explanatory note, `28px` gap, `24px` bottom padding, `1px solid` bottom hairline), followed by uniform 4-column (`lines-grid`, `steps-grid`, `op-strip-grid`), 3-column (`catalog-grid`, `wh-grid`, `featured-grid`), or 2-column (`sectors-grid`, `coverage-grid`, `warehouse-overview`, `quote-workspace` at `1.25fr / 0.75fr`) CSS grids with `16px`–`24px` gutters.

Responsive adaptation follows observed breakpoints at `1080px` (4-col lines grid to 2-col), `1020px` (4-col footer to 2-col), `1000px` (3-col equipment grid to 2-col), `980px` (hero grid stacks, sticky header becomes relative with full-screen mobile nav drawer), `960px` (2-col workspace, warehouse overview, sectors, and category detail grids stack), `900px` (coverage, operational strip 2-col, contact, about, and CTA banner stack), `860px` (container gutter tightens and `.section-header` stacks), `620px` (catalog/warehouse grids collapse to 1 column), `600px` (line cards switch to compact `112px` horizontal rows, hero period and destination controls stack), `560px` (CTA buttons fill 100% width), and `520px` (compact `29px` header mark and icon-plus-count trigger). Both the `72px` header (`position: sticky; top: 0`) and the `/orcamento` logistics form (`position: sticky; top: 90px`) remain anchored during desktop scroll, with `scroll-padding-top: 88px` on `<html>`.

### Named Rules
**The Alternating Sheet Rhythm Rule.** Never stack two identical light or dark section grounds back-to-back on multi-section pages; alternate `#f4f4f6` paper and `#ffffff` white (bordered top and bottom by `1px solid #dadae2`) between `#101012` anchor bands so section boundaries read effortlessly without extra horizontal rules.

## Elevation & Depth

Surfaces rely primarily on flat tonal contrast and `1px` structural hairlines rather than drop shadows at rest. Ambient carbon elevation appears only where an element separates physically from the plane—interactive card hover states, the hero dispatch enclosure, the slide-over quote drawer, and transient status toasts—keeping rest-state catalog grids crisp and printable in feel.

### Shadow Vocabulary
- **Low Hover Lift (`--shadow-sm`)**: `0 4px 16px rgba(16, 16, 18, 0.06)` — applied strictly on `:hover` alongside a `#101012` border shift on `.line-card`, `.sector-card`, `.eq-card`, and `.wh-card`.
- **Intermediate Elevation (`--shadow-md`)**: `0 12px 32px rgba(16, 16, 18, 0.12)` — defined in `:root` and reserved for intermediate floating layers.
- **High Overlay Depth (`--shadow-lg`)**: `0 22px 54px rgba(16, 16, 18, 0.24)` — applied to the hero `.dispatch-board`, the right-anchored `QuoteDrawer` `.drawer-panel` (backed by an `rgba(16, 16, 18, 0.62)` backdrop), and the floating `.quote-toast`.

### Named Rules
**The Hairline Before Shadow Rule.** Default cards, inputs, badges, and tables rest flat against `#f4f4f6` or `#ffffff` with `1px solid #dadae2` hairlines (`#2c2c33` on dark surfaces); introduce shadow only on active pointer hover (`--shadow-sm`) or fixed/modal-layer containers (`--shadow-lg`), never as ambient card decoration at rest.

## Shapes

Every interactive container and content card wears tight, machined rectilinear corners aligned with the Brandkit's angled geometry: `2px` (`--radius-xs`) on stream badges, bay tags, hero simulator selects, and toast buttons; `4px` (`--radius-sm` and `--radius-md`) uniformly across buttons, filter chips, form inputs, catalog cards, sector cards, and workspace panels; and `6px` (`--radius-lg`) exclusively on the hero `.dispatch-board` housing. Unrounded `1px` vertical dividers separate `.op-cell` columns and the full-height `.drawer-panel` edge.

Structural brand identity enters dark and red bands through `2px`–`3px` `#e30606` top edge borders (`.hero-dispatch`, `.about-band`, `.site-footer`) and the skewed `L+` outline watermark SVG (`transform="skewX(-9)"`, `2px` hairline stroke plus translucent `#e30606` or `#101012` `+` fill) anchored in the corner of `.about-band` and `.cta-band`.

### Named Rules
**The Chamfered L+ Watermark Rule.** Render the skewed `L+` outline SVG (`skewX(-9)`) exclusively as a low-contrast, non-interactive (`pointer-events: none`, `aria-hidden="true"`) corner motif behind `#101012` carbon and `#be0404` red bands; never place it behind dense light-ground catalog cards or specification tables.

## Components

- **Buttons (`ButtonLink` & Card Action Triggers):** Machined rectangular action controls (`4px` radius, `Montserrat 800`, `0.84rem`–`0.92rem`, `44px`–`48px` min-height, `11px 20px` padding on standard links). Variants span `primary` (`#e30606` fill, `#ffffff` ink, `#be0404` hover), `secondary` (transparent fill, `2px solid #101012`, inverting to `#101012` fill / `#ffffff` ink on hover), `light` (`#ffffff` fill, `#101012` ink, `#f4f4f6` hover on dark/red bands), `ghost` (borderless `#b80404` link shifting `3px` right to `#101012` on hover), and full-width card add triggers (`#101012` fill on `EquipmentCard`, `#f4f4f6` on `WarehouseItemCard`, both shifting to `#e30606` on hover). Focus-visible uses a global `3px solid #e30606` ring with `3px` offset; disabled actions (`Limpar lista`) step down to `opacity: 0.45`.
- **Stream & Wayfinding Badges (`.stream-badge`):** Compact `2px`-radius uppercase tags (`Montserrat 800`, `0.75rem`, tracking `0.04em`, `4px 10px` padding) positioned inline beside item codes, inside `.section-tag-row` under section headings, or beside card titles. `Locação` uses `#e30606` fill with `#ffffff` ink; `Armazém` uses `#101012` fill with `#ffffff` ink; depot bays and corridors (`BAIA A1`, `CORREDOR E1`, `Sede Arruda`) use `#ececf0` fill, `#101012` ink, and `1px solid #dadae2` borders.
- **Filter Chips & Stage Tabs:** Crisp `4px`-radius toggle buttons (`40px`–`42px` min-height, `8px 13px`–`15px` padding, `1px solid #dadae2` border on light surfaces) using `aria-pressed="true"` to swap to `#e30606` on catalog line filters or `#101012` on home/warehouse filters. Inside the dark hero simulator, `.stage-tab` drops the chip treatment for borderless single-line text tabs with short stage names (`Fundação`, `Estrutura`, `Alvenaria`, `Fachada`; full name in `aria-label`) over a `#2c2c33` hairline, `#d0d0d8` resting ink, and a `2px` `#e30606` underline with `#ffffff` ink when active (`aria-selected="true"`).
- **Specification Cards (`EquipmentCard` & `WarehouseItemCard`):** White `#ffffff` sheets (`20px` padding, `4px` radius, `1px solid #dadae2`, shifting to `#101012` border and `--shadow-sm` on hover) pairing a `Barlow 800` title with stream badge + tabular SKU code below it, concise application summary, `1px` hairline-divided specification `<dl>` rows (`Alimentação`, `Capacidade`, `Operação` / `Especificação`), suggested cycle or unit note, and a full-width add-to-manifest button.
- **Form Inputs & Search Fields:** Light-ground inputs, selects, and textareas on `/orcamento` and `/contato` use `#f4f4f6` fill, `1px solid #dadae2` border, `4px` radius, `42px`–`44px` min-height, `9px 12px` padding, `#101012` ink, and `#e30606` caret and `:focus-visible` ring. Dark-hero search inputs (`/equipamentos`, `/armazem`) sit inside `#18181c` containers (`48px` min-height, `1px solid #2c2c33`, `#d0d0d8` placeholder ink).
- **Navigation (`SiteHeader` & `SiteFooter`):** Sticky `72px` `#101012` header (`1px solid #2c2c33` bottom hairline) carrying the vector `/brand/locamais-logo-white.svg` mark, 4 concise links (`Equipamentos`, `Armazém`, `Empresa`, `Contato`) marked by a `2px` `#e30606` bottom rule on hover and `aria-current="page"`, the `Romaneio` counter button (`#18181c` fill with `#e30606` tabular count pill), and the `Orçar agora` WhatsApp button (`#e30606`), collapsing below `980px` into a full-screen `#101012` drawer menu. The `#101012` footer carries a `3px solid #e30606` top divider and a 4-column layout (`1.3fr 1.2fr 0.9fr 0.8fr`) with `0.78rem` uppercase `Montserrat 800` headers.
- **Signature Components (`HeroRequisition` Dispatch Board, `QuoteDrawer` & `QuoteWorkspace`):** The hero `.dispatch-board` (`#18181c`, `6px` radius, no resting shadow) frames a bare 16:6 yard photograph above the 4-stage `Simulador rápido de carga`: text tabs, unboxed hairline-divided Locação/Armazém preview rows (equipment rows keep their capacity spec), one compact row of inline-labelled period/destination selectors, a single `#e30606` primary `Adicionar ao romaneio` action and an outlined secondary `Cotar kit` WhatsApp link. The Romaneio counter lives only in `SiteHeader`. Persisted `localStorage` selections feed the right-anchored `460px` `QuoteDrawer` (backed by `.quote-toast` confirmation) and `/orcamento` two-column `QuoteWorkspace` with inline quantity steppers, rental period `<select>` controls, live plain-text WhatsApp `<pre>` preview, and sticky customer logistics form.

## Do's and Don'ts

### Do:
- **Do** enforce the `#101012` Carbon, `#ffffff` White, `#f4f4f6` Paper, and `#e30606` Signal Red palette with `#b80404` for light-ground red text/icons and `#ff7c7c` for dark-ground red labels.
- **Do** pair `Barlow` (`800`–`900`, `-0.02em` tracking) headings with `Montserrat` (`500`–`800`) body/controls and apply `tabular-nums` (`.tabular`) to all SKU codes, bay tags, measurements, and manifest counters.
- **Do** separate rental equipment and warehouse consumables visually everywhere using `#e30606` `Locação` badges and `#101012` `Armazém` badges, placing stream and bay badges inline or below card/section headings.
- **Do** keep cards, inputs, and buttons machined within `2px`–`4px` radii (`6px` max on `.dispatch-board`) framed by `1px solid #dadae2` or `#2c2c33` hairlines, reserving `--shadow-sm` for pointer hover and `--shadow-lg` for floating overlays.
- **Do** expose equipment power (`220V` / `Combustão` / `Estrutural`), capacity, and bay/corridor codes directly inside spec tables before quote dispatch, keeping empty states and WhatsApp recovery paths visible in `QuoteDrawer` and `QuoteWorkspace`.

### Don't:
- **Don't** set `#e30606` directly as small copy, links, or icon ink on `#ffffff` or `#f4f4f6` backgrounds; route light-ground red ink through `#b80404` (`--color-red-ink`) and dark-ground red labels through `#ff7c7c` (`--color-red-on-dark`) to safeguard contrast.
- **Don't** substitute unapproved display or body fonts for `Barlow` and `Montserrat`, or introduce secondary chromatic accents (such as bright green `#25d366` fills or off-brand blues/yellows) into UI buttons and badges.
- **Don't** apply pill corners (`> 6px`), soft drop shadows at rest, or frosted backdrop blur to cards, badges, and workspace panels; keep surfaces bounded by `1px solid #dadae2` or `#2c2c33` hairlines.
- **Don't** merge `Locação` and `Armazém` visual badges into one neutral treatment or hide equipment power (`220V` / `Combustão` / `Estrutural`), capacity, and bay/corridor codes inside tooltips or collapsed accordions.
- **Don't** fabricate unconfirmed unit prices in BRL, customer testimonials, fleet counts, or certifications anywhere in catalog cards or promotional bands.

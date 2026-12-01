---
name: Bakery Box PR
description: An editorial patisserie page in café brown and cream, where the pastry sits on a giant Bodoni wordmark.
colors:
  brown: "#4a2b1d"
  cream: "#f2e8d8"
  cream-2: "#e9dcc6"
  tan: "#d8c0a0"
  ink: "#24160f"
  ink-soft: "#5b4637"
  caramel: "#c98b52"
  caramel-light: "#e6bb8a"
  open: "#3e8b57"
typography:
  display:
    fontFamily: "Bodoni Moda, Didot, Bodoni 72, Georgia, serif"
    fontSize: "clamp(4rem, 12.4vw, 13rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.035em"
  wordmark:
    fontFamily: "Bodoni Moda, Didot, Bodoni 72, Georgia, serif"
    fontSize: "clamp(4rem, 17.5vw, 19rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Bodoni Moda, Didot, Bodoni 72, Georgia, serif"
    fontSize: "clamp(2.3rem, 5vw, 4.4rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Bodoni Moda, Didot, Bodoni 72, Georgia, serif"
    fontSize: "clamp(1.9rem, 4.1vw, 3.6rem)"
    fontWeight: 400
    lineHeight: 1.14
    letterSpacing: "-0.015em"
  title-italic:
    fontFamily: "Bodoni Moda, Didot, Bodoni 72, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.7vw, 1.55rem)"
    fontWeight: 400
    lineHeight: 1.38
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Bodoni Moda, Didot, Bodoni 72, Georgia, serif"
    fontSize: "0.76rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.14em"
  button:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.97rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.01em"
  tag:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.64rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  card: "22px"
  pill: "999px"
  focus: "4px"
  frame: "0px"
spacing:
  gutter: "clamp(1rem, 4vw, 3.5rem)"
  max: "80rem"
  band: "clamp(5rem, 10vw, 8.5rem)"
  rail-gap: "24px"
  bar: "5.75rem"
components:
  button-primary:
    backgroundColor: "{colors.brown}"
    textColor: "{colors.cream}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.45rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
  button-outline:
    textColor: "{colors.brown}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.45rem"
    height: "3rem"
  button-outline-hover:
    backgroundColor: "{colors.brown}"
    textColor: "{colors.cream}"
  button-cream:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.brown}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.45rem"
    height: "3rem"
  button-outline-cream:
    textColor: "{colors.cream}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.45rem"
    height: "3rem"
  button-outline-cream-hover:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.brown}"
  button-caramel:
    backgroundColor: "{colors.caramel}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.45rem"
    height: "3rem"
  button-sm:
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.1rem"
    height: "2.5rem"
  button-round:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "3rem"
  button-round-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
  chip:
    rounded: "{rounded.pill}"
    padding: "0.45rem 1.05rem"
    height: "2.5rem"
  chip-filter-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
  tag:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.tag}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.55rem"
  tag-onbrown:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.brown}"
    typography: "{typography.tag}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.55rem"
  card-media:
    backgroundColor: "{colors.cream-2}"
    textColor: "{colors.brown}"
    rounded: "{rounded.card}"
  card-name:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.32rem 1rem"
  logo-box:
    textColor: "{colors.ink}"
    rounded: "{rounded.frame}"
    padding: "0.55rem 0.6rem 0.5rem"
    width: "4.3rem"
  drag-cursor:
    backgroundColor: "{colors.caramel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "5.5rem"
---

# Design System: Bakery Box PR

## Overview

**Creative North Star: "The Pastry on the Wordmark"**

The page reads like a patisserie's printed lookbook. The name "Bakery Box", set huge in high-contrast Bodoni, is the stage, and one pastry is set down on it, overlapping the letters the way a cutout photograph overlaps a magazine headline. Everything else stays out of the pastry's way: two committed field colours (café brown and cream) laid as full-width bands, hairline rules instead of boxes, pill-shaped controls, and a single caramel garnish.

The density is calm and editorial. Each band carries one idea led by one product or one headline, with generous vertical padding and centred or two-column compositions inside an 80rem measure. Type does the structural work; there is no card grid of icons and no scattered decoration. The owner's logo (type-only "Bakery / Box" in a thin square frame) is the one geometric motif, and it repeats at page scale as the hairline frame around the hero.

Imagery is food-first. Until the owner's cutout PNGs and photos arrive, monoline pastry drawings stand in, always carrying a small "sample / photo pending" tag so a placeholder is never mistaken for the real product.

**Key Characteristics:**
- Café brown and cream as full-width bands; espresso ink for text on cream.
- Bodoni Moda for everything that speaks (wordmark, headlines, labels, hours); Hanken Grotesk for everything that explains or acts (body, buttons, tags).
- One italic accent phrase per headline.
- The logo's hairline square as the hero frame; 22px rounded photo cards; 999px pills for every control and label.
- Shadows belong to pastries only: drop shadows under cutouts and a light plinth under product drawings.
- Caramel is a garnish: drag cursor, rotating badge, phone-dock order pill.

## Colors

A two-colour café palette (roasted brown and warm cream) with espresso ink, a caramel garnish and one functional green.

### Primary
- **Café Brown** (`brown`): the field colour. Every brown band (statement, boxes, visit, footer), the phone dock, solid pills, the selection highlight and the scrollbar thumb. Pastry drawings on cream take this colour.

### Secondary
- **Caramel** (`caramel`): the garnish. Only the "Desliza" drag cursor, the rotating badge disc and the phone dock's order pill. Ink text sits on it; it is never used as text on cream.
- **Caramel Cream** (`caramel-light`): the accent ink on brown. Italic accent words inside headlines on brown bands, today's row in the hours table, and the "today" micro-chip behind brown text.

### Tertiary
- **Open Green** (`open`): status only. The filled dot of the live "open now" pill and its breathing ring. Nothing decorative is ever green.

### Neutral
- **Cream** (`cream`): the ground. Page background, cream bands, the hero panel, text on brown, cream pills, the tag fill on brown.
- **Studio Cream** (`cream-2`): top of the studio-backdrop gradient behind product drawings and photo placeholders.
- **Studio Tan** (`tan`): bottom of that backdrop gradient; the floor the pastry stands on.
- **Espresso Ink** (`ink`): body and headline text on cream, the logo frame, the round arrow buttons, active filter chips, tags on cream, and the hover state of solid pills.
- **Soft Espresso** (`ink-soft`): secondary text on cream: card descriptions, notes, reviewer credits, status detail line.

Hairlines and translucent text are alpha steps of ink on cream and of cream on brown, never new hues: ink at .14 (top bar rule), .35 (section and quote rules), .5 to .55 (status pill border, hero frame); cream at .16 (hours rows), .3 (column and spec rules), .55 to .92 (secondary text and borders on brown).

### Named Rules
**The Two-Band Rule.** The page has exactly two field colours, café brown and cream, each laid full-width edge to edge. No third background colour, no tinted panels inside a band. Adjacent bands of the same colour are allowed only when a hairline or a clear change of content separates them.

**The Caramel Garnish Rule.** Caramel appears on at most three kinds of object: the drag cursor, the rotating badge, and the dock's order pill. Caramel Cream is the only accent text colour and it lives on brown. Caramel is never text on cream.

**The Green Means Open Rule.** Green is reserved for the open-now status dot. If something is green, the shop is open.

## Typography

**Display Font:** Bodoni Moda (with Didot, Bodoni 72, Georgia), self-hosted variable, roman and italic
**Body Font:** Hanken Grotesk (with system-ui), self-hosted variable

**Character:** A Didone with hairline serifs and fat stems carries the brand voice, echoing the owner's logo; a quiet, open grotesque handles reading and action so the serif never has to work small.

### Hierarchy
- **Display** (400, clamp(4rem, 12.4vw, 13rem), 1, -0.035em): the hero "Bakery Box" only, one word per line on phones (up to 23vw).
- **Wordmark** (400, clamp(4rem, 17.5vw, 19rem), 1, -0.045em): the footer's closing wordmark, edge to edge on brown.
- **Headline** (400, clamp(2.3rem, 5vw, 4.4rem), 1.02, -0.02em): section titles, balanced, with one italic accent phrase.
- **Lead** (400, clamp(1.9rem, 4.1vw, 3.6rem), 1.14): the brown statement line, centred, 24ch.
- **Italic Title** (italic 400, clamp(1.25rem, 1.7vw, 1.55rem), 1.38): review quotes; the same italic voice at 1.05 to 3rem carries the hero caption, the signature product name, the story pull quote and photo labels.
- **Body** (400, 1.0625rem, 1.6): reading text, Hanken; secondary copy at .95rem/1.45 in Soft Espresso; lead paragraphs at 1.15rem; measures of 24 to 38ch.
- **Label** (Bodoni 600, .74 to .78rem, .14em, uppercase): names of data only, never a line above a headline: spec terms, visit column headings, product name pills, hours. Hours set in Bodoni with lining tabular figures.
- **Button** (Hanken 600, .97rem, .01em; .9rem small): every pill.
- **Tag** (Hanken 600, .62 to .64rem, .1em, uppercase): placeholder and status micro-labels in pills.

### Named Rules
**The Italic Accent Rule.** A headline carries at most one italic phrase, set in `<em>`: Caramel Cream on brown, ink on cream. The italic is the emphasis; never add bold or underline to it.

**The Two Voices Rule.** Bodoni speaks (names, headlines, labels, figures); Hanken explains and acts (paragraphs, buttons, tags, chips). A button is never set in Bodoni, a headline never in Hanken.

## Layout

A single column of full-width bands. Each band pads clamp(5rem, 10vw, 8.5rem) vertically and the side gutter (clamp(1rem, 4vw, 3.5rem)); its content sits in an 80rem measure, centred. Inside bands, compositions are centred statements, or two equal or 1.15:1 columns (signature product, boxes) that collapse to one column below 1024px. Reviews and visit columns run three-up, then two (visit), then one below 760px.

The hero is a framed panel under a sticky cream top bar (5.75rem, 5rem on phones): it fills the viewport height minus the bar (32 to 56rem), with the wordmark and pastry centred and a three-part foot row (caption, two pills, live status). On phones the frame grows to content, the words stack with the pastry between them, and the foot stacks centrally with full-width pills.

The product rail breaks out of the measure to the viewport edge, scroll-snaps cards of clamp(15rem, 23vw, 19.5rem) (72vw on phones) with a 24px gap, and pads its start to align with the measure. Below 760px the top nav hides and a brown dock with two pills slides up from the bottom.

Breakpoints: 1024px, 760px, 400px.

### Named Rules
**The Hairline Frame Rule.** The logo's square frame is the only box in the system: 1.5px ink around the logo, 1px ink at .55 around the hero. Elsewhere, structure is drawn with single 1px hairlines (rules, column dividers, row lines), never with filled boxes or borders on all sides.

## Elevation & Depth

UI is flat: bands, pills, cards and the top bar have no shadows (the bar is cream at .94 over content with a hairline bottom rule). Depth exists only for food, so a pastry looks set down on the page.

### Shadow Vocabulary
- **Hero cutout** (`filter: drop-shadow(0 28px 30px rgba(36, 22, 15, .28))`): the hero pastry floating over the wordmark.
- **Signature cutout** (`filter: drop-shadow(0 26px 28px rgba(0, 0, 0, .35))`): the featured product on brown.
- **Card cutout** (`filter: drop-shadow(0 8px 8px rgba(36, 22, 15, .22))`): product cutouts on the studio backdrop.
- **Plinth** (`box-shadow: 0 1px 0 rgba(36, 22, 15, .25), 0 14px 18px -8px rgba(36, 22, 15, .4)`): the light elliptical stand under each product.

### Named Rules
**The Cutout Shadow Rule.** Shadows belong to pastries and their plinths. No control, card frame or band ever casts one.

## Shapes

Three shapes, each with one job. Photo and product cards round to 22px and clip their image. Every control and every label is a full pill (999px) or a circle (arrow buttons, drag cursor, status dot, badge). Frames (logo, hero) are square with hairline borders and no radius. Monoline pastry drawings (2.6px stroke, round caps) are applied as masks so they take the colour of their surroundings: brown on cream, cream on brown.

### Named Rules
**The Pill, Card or Frame Rule.** If you can press it or it labels something, it is a pill. If it holds a photo, it is a 22px card. If it frames the brand, it is a square hairline. Nothing else gets a radius.

## Components

### Buttons
Soft, confident pills that invert on hover.
- **Shape:** full pill (999px), minimum 3rem tall (2.5rem small), 1.5px border slot, icon plus label with a .55rem gap.
- **Solid:** Café Brown with cream text (.8rem 1.45rem); hover deepens to Espresso Ink.
- **Outline:** brown border and text on cream; hover fills brown with cream text.
- **On brown:** cream fill with brown text (hover lightens slightly), or cream outline at .7 that fills cream on hover.
- **Caramel:** caramel fill with ink text, used only for the dock's order pill.
- **Motion:** colour transitions .25s on the house ease-out; press scales to .97 in .08s.
- **Round arrows:** 3rem circles with a 1px ink border that fill ink on hover and fade to .3 when disabled.

### Chips
- **Style:** 1px currentColor border, transparent, Hanken 500 .9rem, 2.5rem tall pill. Used for menu filters and footer links.
- **State:** active filter fills ink with cream text; hover on inactive tints ink at .07.

### Tags
- **Style:** tiny uppercase Hanken pills: ink with cream text on cream, cream with brown text on brown. They mark placeholders ("Foto pendiente", "Ejemplo", "Horario de ejemplo") and sit at a card's top-left corner (12 to 14px inset).

### Cards / Containers
- **Corner Style:** 22px, clipped.
- **Background:** studio backdrop gradient from Studio Cream to Studio Tan (4:5 product and story photos), cream for the 4:3 box photo.
- **Shadow Strategy:** none on the card; a plinth and drop shadow on the pastry inside (see Elevation & Depth).
- **Below the image:** a centred outlined name pill (Bodoni label, ink hairline) and a short Soft Espresso description.

### Navigation
- **Top bar:** sticky, cream at .94 with an ink hairline, three columns: logo box, centred text links (Hanken 500 .95rem, a 1px underline grows from left on hover), and the ES/EN toggle plus a small solid order pill.
- **Language toggle:** an ink-outlined pill with two 2.75rem round buttons; the pressed one fills ink.
- **Mobile:** links hide; the brown dock (cream "Visítanos" pill, caramel order pill) slides up once the hero leaves view.

### Status Pill
Hairline pill (ink at .5; cream at .55 on brown) with a dot, a bold word ("Abierto ahora") and a softer detail line. The dot is an outlined ring when closed and fills Open Green with a slow 2.4s breathing ring when open.

### Rotating Badge
A caramel disc (clamp(7.5rem, 11vw, 9.75rem)) pinned off the corner of the box photo, with uppercase Hanken text circling it on a 26s linear spin and the logo's square and "Bakery / Box" in Bodoni at its centre. Static under reduced motion.

### Drag Cursor
Over the product rail a 5.5rem caramel circle reading "Desliza" replaces the pointer, scales in from .6 and squeezes to .82 while pressed.

### Hero Stage
The wordmark with the pastry placed over the gap between its two words (measured at runtime). On scroll the pastry rises faster than the letters (0.22 against 0.08 of scroll) with a slight counter-clockwise tilt; on load the words rise .18em and the pastry is set down from a 3° tilt. All of it is static under reduced motion.

## Do's and Don'ts

### Do:
- **Do** lay every section as a full-width brown or cream band, padded clamp(5rem, 10vw, 8.5rem), content inside 80rem.
- **Do** give each headline one italic accent phrase: Caramel Cream on brown, ink on cream.
- **Do** make every control and label a 999px pill and every photo a 22px clipped card.
- **Do** draw structure with 1px hairlines in ink or cream alpha, never with boxed panels.
- **Do** put drop shadows only under pastries and their plinths.
- **Do** tag every placeholder drawing or sample datum with a pill tag until the owner's real asset replaces it.
- **Do** use the house ease (cubic-bezier(.16, 1, .3, 1)) and keep every animation still under reduced motion.

### Don't:
- **Don't** use caramel as text on cream, or use caramel anywhere beyond the drag cursor, the badge and the dock's order pill.
- **Don't** introduce a third field colour or a tinted panel inside a band.
- **Don't** set buttons, chips or tags in Bodoni, or headlines in Hanken.
- **Don't** put shadows on cards, pills, bands or the top bar.
- **Don't** use green for anything but the open-now status.
- **Don't** build card grids of icons or scatter decoration; one product leads each section.

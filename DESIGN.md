---
name: Bakery Box PR
description: A hand-painted panadería storefront on a turquoise cement wall.
colors:
  wall: "#1f7c74"
  zocalo: "#0d5853"
  board: "#fbf8f1"
  red: "#c8301c"
  red-deep: "#a8220f"
  yellow: "#f6c02e"
  ink: "#1e140f"
  ink-soft: "#4a362a"
  pink: "#f7b6c2"
  neon-red: "#ff5468"
  neon-blue: "#5fd3ff"
typography:
  display:
    fontFamily: "Bungee, Arial Black, sans-serif"
    fontSize: "clamp(3.6rem, 10.5vw, 9rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Bungee Inline, Bungee, sans-serif"
    fontSize: "clamp(2.2rem, 5.6vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.01em"
  headline-block:
    fontFamily: "Bungee, Arial Black, sans-serif"
    fontSize: "clamp(2.6rem, 6.4vw, 5.25rem)"
    fontWeight: 400
    lineHeight: 0.95
  title:
    fontFamily: "Bungee, Arial Black, sans-serif"
    fontSize: "clamp(1.9rem, 3.6vw, 2.9rem)"
    fontWeight: 400
    lineHeight: 1
  item:
    fontFamily: "Bungee, Arial Black, sans-serif"
    fontSize: "1.02rem"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "0.01em"
  script:
    fontFamily: "Yellowtail, Brush Script MT, cursive"
    fontSize: "clamp(1.6rem, 3.4vw, 2.4rem)"
    fontWeight: 400
    lineHeight: 1.1
  neon:
    fontFamily: "Tilt Neon, Rubik, sans-serif"
    fontSize: "clamp(2.4rem, 4.8vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.08em"
  body:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  button:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "0.01em"
  label:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "0.62rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.08em"
rounded:
  tag: "4px"
  note: "6px"
  board: "8px"
  plaque: "10px"
  snap: "12px"
  window: "14px"
  neon: "16px"
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 4vw, 3rem)"
  max: "76rem"
  board-pad: "clamp(1.75rem, 4.5vw, 3.75rem)"
  section: "clamp(4rem, 8vw, 7rem)"
  plaque-gap: "0.8rem"
components:
  plaque-red:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    typography: "{typography.button}"
    rounded: "{rounded.plaque}"
    padding: "0.8rem 1.4rem"
    height: "3.25rem"
  plaque-yellow:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.plaque}"
    padding: "0.8rem 1.4rem"
    height: "3.25rem"
  plaque-white:
    backgroundColor: "{colors.board}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.plaque}"
    padding: "0.8rem 1.4rem"
    height: "3.25rem"
  plaque-sm:
    rounded: "{rounded.plaque}"
    padding: "0.45rem 0.9rem"
    height: "2.5rem"
  board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.ink}"
    rounded: "{rounded.board}"
    padding: "{spacing.board-pad}"
  note:
    backgroundColor: "{colors.board}"
    textColor: "{colors.ink}"
    rounded: "{rounded.note}"
    padding: "2.4rem 1.6rem 1.5rem"
  tag:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "0.3rem 0.4rem"
  lang-toggle:
    backgroundColor: "{colors.board}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 0.7rem"
  lang-toggle-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
  neon-sign:
    backgroundColor: "#140d0a"
    textColor: "#ffe9ec"
    typography: "{typography.neon}"
    rounded: "{rounded.neon}"
    padding: "1.3rem 2rem 1.4rem"
---

# Design System: Bakery Box PR

## Overview

**Creative North Star: "The Painted Storefront"**

The page is a wall, not a canvas. Everything sits on a deep painted-cement turquoise ground with a faint brushed-cement grain, and every piece of content is something a sign painter or shopkeeper would hang on that wall: lime-white signboards pinstriped in red, painted plaques for actions, framed shop-window photos, pinned paper notes, and a neon tube sign that tells the truth about whether the shop is open. The language is rotulación, the hand-lettered signage of the Puerto Rican panadería, so lettering is block-cut, keylined in ink and given a solid painted block shade.

Density is generous and object-like. Each section is one hung object (a board, a band, a window) with clear air of wall around it, and the wall carries lime-white text of its own between objects. Lower sections drop to a deep teal zócalo band, the darker wainscot painted along the bottom of a storefront, with a yellow, red and ink stripe along its top edge. Motion is sparse and physical: the big sign paints on once with a brush-wipe, boards drop the last few pixels into place, and the neon flickers on only when the shop is actually open. Under reduced motion everything is static.

The system rejects the category default of a photo hero over a white card grid; product sits inside painted frames on a painted wall, never on a blank page.

**Key Characteristics:**
- Turquoise cement wall as the page ground; lime-white boards hung on it.
- Block sign lettering with ink keyline and stepped block shade; Yellowtail script as the painter's flourish.
- Painted plaque buttons with a 2px inner pinstripe inset 8px from the edge.
- Thick ink frames with a fine yellow inner line around every photo.
- Deep teal zócalo band with a yellow / red / ink stripe for story and closing sections.
- One live neon sign as status, never as decoration.

## Colors

A sign painter's limited kit: one wall color and its darker wainscot, one lime-white, sign red, mango yellow and a warm near-black ink, with neon reserved for the one lit sign.

### Primary
- **Sign Red** (`red`): the lettering color of headings on boards and the wall, the primary action plaque, board pinstripes and the paper-note tack. On the wall it never stands alone: it always carries a full ink keyline.
- **Mango Yellow** (`yellow`): the fill of the big block sign, the secondary (order) plaque, script on the wall and zócalo, the top stripe of the zócalo, the today row in the hours table, selection and the outer focus halo.

### Secondary
- **Deep Sign Red** (`red-deep`): script and small emphatic text on lime-white (review signatures, closed days, board script) where plain red would be too light for small sizes.

### Tertiary
- **Bakery-Box Pink** (`pink`): the shop-window display ground and the featured box frame. A pastry-box pink, used only inside frames, never as a surface on the wall.
- **Neon Red** (`neon-red`) and **Neon Blue** (`neon-blue`): glow only, on the neon sign when lit. They are light, not paint.

### Neutral
- **Cement Turquoise** (`wall`): the page ground, also the browser theme color. Always under the brushed-cement texture.
- **Zócalo Teal** (`zocalo`): the darker band for the story and closing sections, and the empty-photo placeholder text.
- **Lime-White** (`board`): signboards, paper notes, the language toggle and the white plaque; also body text painted straight on the wall.
- **Sign Ink** (`ink`): text on boards, every outline and keyline, frames, block shades, the top bar rule, tags and the footer.
- **Soft Ink** (`ink-soft`): secondary copy on boards (item descriptions, board footnotes).

### Named Rules
**The Hung-Object Rule.** Text on the wall is lime-white; anything hung on the wall (board, note, window pane, toggle) carries its own ink text. Never put ink text straight on the turquoise.

**The Keyline Rule.** Red or yellow lettering placed on the turquoise wall always carries an ink keyline (at least 1px on all sides) plus a block shade; neither color holds legibility against the wall on its own. Yellow on the darker zócalo reads without one. On lime-white, a 2-3px ink drop is enough.

**The One Light Rule.** Neon colors appear only on the live status sign, and only when it is open. Nothing else glows.

## Typography

**Display Font:** Bungee (with Arial Black), layered with Bungee Inline
**Body Font:** Rubik (variable, 300-900, with system-ui)
**Script Font:** Yellowtail (with Brush Script MT)
**Status Font:** Tilt Neon, for the neon sign only

**Character:** Bungee is the block-cut signage alphabet; Yellowtail is the painter's swash running across or beneath it; Rubik is the sturdy, rounded reading voice that sits comfortably next to both. All signage is set in caps; Rubik carries every sentence.

### Hierarchy
- **Display** (Bungee 400 layered under Bungee Inline, `display`): the shop name and the closing call. Two stacked layers in one grid cell: a yellow Bungee fill with ink keyline and a 7-step block shade, and a red Bungee Inline layer on top. Phone: up to 21vw, capped at 6.5ch.
- **Headline** (Bungee Inline 400, `headline`): section signs ("La vitrina", reviews, visit) in red with a 3px ink drop; on the wall, add the full keyline.
- **Headline Block** (Bungee 400, `headline-block`): the zócalo statement in lime-white with a 4px ink drop.
- **Title** (Bungee 400, `title`): the featured product on a board, red with a 2px ink drop.
- **Item** (Bungee 400, `item`): product names on the menu board, ink, uppercase.
- **Script** (Yellowtail 400, `script`): the line that answers a sign, set beneath or across it, and column heads on boards (up to 2.6rem). Deep red on boards; yellow on the zócalo, and yellow with a full ink keyline on the wall.
- **Body** (Rubik 400, `body`): 1rem on phones. Ledes run 1.05-1.35rem, capped at 34-44ch.
- **Button** (Rubik 800, `button`): plaque labels, with an optional Rubik 500 0.82rem sub-line.
- **Label** (Rubik 700, `label`, uppercase): ink tags that mark placeholders and "today"; 0.62-0.7rem.

### Named Rules
**The Two-Layer Sign Rule.** The biggest lettering is always two layers in the same cell: a shaded Bungee fill and a Bungee Inline face over it. The fill layer is hidden from assistive tech; the inline layer carries the text.

**The Script Answers Rule.** Yellowtail appears as a full-size line that completes a sign (never smaller than 1.6rem). It is never a small tracked label stacked above a heading.

## Layout

Single column of hung objects on a centered 76rem maximum with a fluid gutter (`gutter`). Sections breathe on a `section` rhythm (4-7rem). The first viewport is a centered sign band, then a two-column storefront row (window 1.35fr, counter 1fr). The menu board splits into three columns separated by 2px dashed ink rules at 35% opacity; the feature row and the story use asymmetric two-column grids (0.9/1.1 and 1.1/1).

Breakpoints step at 960px (all grids collapse to one column, the counter moves above the window and centers, the top nav hides), 760px (a fixed ink dock with the two primary plaques slides up from the bottom, topped by a 3px yellow rule), 560px (body drops to 1rem, the wordmark name hides, hero actions stack full width) and 400px (board padding tightens, the "today" tag becomes screen-reader only). The top bar is sticky, 92% wall color with a 6px blur and a 3px ink bottom rule.

## Elevation & Depth

Depth is physical: objects hang on a wall and cast a soft, two-part shadow (a tight contact shadow plus a long diffuse drop), tinted with the ink color rather than black. Lettering gets its own depth from hard painted block shades, which are a painting technique, not a light effect. Boards, plaques and frames never use hard offset box shadows.

### Shadow Vocabulary
- **Board shadow** (`box-shadow: 0 2px 3px rgba(30,20,15,.18), 0 18px 40px -12px rgba(30,20,15,.45)`): boards, notes, the window, photo frames, the neon housing.
- **Plaque shadow** (`box-shadow: 0 2px 2px rgba(30,20,15,.22), 0 10px 18px -8px rgba(30,20,15,.55)`): plaques at rest; lifts on hover and flattens to a 1px contact shadow when pressed.
- **Block shade** (`text-shadow` stepped ink copies at 0.009em each, 7 steps, over a 0.012em keyline): the display sign. Smaller signs use a single 2-4px ink drop.

### Named Rules
**The Hanging Rule.** Shadows describe an object hanging on the wall. If it isn't hung (wall text, the zócalo band, the top bar), it has no shadow.

## Shapes

Slightly softened painted rectangles: 4px tags, 6px notes, 8px boards and frames, 10px plaques, 12-16px for the heavy window, photo snaps and neon housing. The only full pill is the language toggle. Borders are ink and heavy (3px on plaques, frames and the toggle; 10-14px on the window and photo snaps). Boards carry their pinstripe as stacked inset shadows: lime-white 10px, red 3px, lime-white 3px, red 1px. Recurring silhouettes: the double-rule bars flanking the place line, the painted flourish under the name, the round red tack on notes, the tilted note (-1.2 to 0.9 degrees).

## Components

### Buttons (Plaques)
Painted wooden plaques: confident, tactile, a little raised off the wall.
- **Shape:** gently rounded rectangle (`plaque`), 3px ink border, minimum 3.25rem tall (2.5rem small).
- **Pinstripe:** a 2px inner line drawn as an outline inset 8px (6px small): translucent white on red, translucent ink on yellow, translucent red on lime-white.
- **Red (primary, visit):** red ground, white Rubik 800 label, optional sub-line. **Yellow (order on DoorDash):** yellow ground, ink label. **White (call):** lime-white ground, ink label.
- **Hover / Active:** lifts 2px with a deeper shadow on the house ease (`cubic-bezier(.16,1,.3,1)`, 0.25s); presses down 1px with a flat contact shadow in 0.06s. No hover lift under reduced motion.
- **Focus:** pinstripe stays; a 3px ink ring with a 7px yellow halo outside it.
- Leading drawn icon (24px viewBox, 2.2 stroke, round joins) at 1.25em.

### Cards / Containers (Boards and Notes)
- **Board:** lime-white, 8px corners, the double red pinstripe, board shadow, fluid padding (`board-pad`). Ink text. Heads center a Bungee Inline sign over a deep-red script line.
- **Note:** lime-white paper, 6px corners, board shadow, a red tack with an ink rim at top center, rotated by a small per-item tilt. Quote in Rubik 1.1rem, signature in Yellowtail deep red.
- Below-the-fold boards settle in on scroll: armed 26px low with double tilt, dropping into place over 1s. Content is never hidden.

### Frames
- **Shop window and photo snaps:** ink frame 10-14px thick with a 2px yellow inner line, board shadow, a diagonal glass reflection on the window pane. Gilt lettering (yellow script, lime-white tracked Bungee, both ink-keylined) can be painted over the window glass.
- **Product frame:** 3px ink border, 8px corners, square, on a pastel ground that rotates through mint (#e3f1ee), cream (#fde9c3) and pink (#fbdbe1); the feature frame is 4px on pink.
- **Empty photo:** lime-white with a dashed zócalo border and a drawn camera icon, labelled as a placeholder.

### Chips (Tags)
- **Style:** ink ground, yellow uppercase Rubik 700 label, 4px corners. Pinned to a frame corner or inline beside a heading.
- **Use:** only for honest status: placeholders ("Ejemplo", "Horario de ejemplo") and the "today" marker in the hours table.

### Navigation
- **Top bar:** sticky, translucent wall, 3px ink rule. Wordmark is a red BB box with a yellow pinstripe and a Bungee name with a yellow "PR" plate. Rubik 700 links underline with a 3px yellow bar on hover. A small yellow order plaque sits at the far right.
- **Language toggle:** lime-white pill with a 3px ink border; the pressed side inverts to ink with yellow text.
- **Phone dock:** below 760px, an ink bar with the red and yellow plaques side by side.

### Hours Table
Tabular-figure rows with 1px dashed ink rules at 30%; times right-aligned. Today's row fills yellow at weight 800 with an ink "today" tag; closed days set in deep red. A status line below pairs a red (closed) or green (open) dot with the live status text.

### Neon Status Sign (signature)
A near-black board (#140d0a, 16px corners, 4px brown rim) with four metal standoffs, a blue frame tube and a transformer wire running off the bottom. The word is set in Tilt Neon caps. Unlit, the tube reads as dusty pink glass (#9c7a81), still legible. When the real hours say open, the blue frame and the red word ignite with a stepped 1.6s flicker and hold a layered glow in neon red and neon blue. It is a live region; the reading of status comes from the text, not the glow.

## Do's and Don'ts

### Do:
- **Do** set every surface on the cement wall (`wall` plus the brushed texture) or the zócalo band; content lives on hung objects.
- **Do** give red and yellow lettering on the wall an ink keyline and block shade (The Keyline Rule).
- **Do** build actions as plaques: 3px ink border, 10px corners, inset pinstripe, red for visiting, yellow for ordering.
- **Do** put every photo in an ink frame with the 2px yellow inner line, or a 3px ink product frame on a pastel ground.
- **Do** keep motion to the one paint-on reveal, the board settle and the neon ignition, all on `cubic-bezier(.16,1,.3,1)`, and static under reduced motion.
- **Do** use the drawn SVG icon set (2.2 stroke, round joins) for every icon.
- **Do** label placeholder content with an ink tag until the owner's real material arrives.

### Don't:
- **Don't** set ink text directly on the turquoise wall or lime-white text on a board (The Hung-Object Rule).
- **Don't** use neon colors or glow anywhere but the live status sign (The One Light Rule).
- **Don't** give boards, plaques or frames a hard offset box shadow; the hard block shade belongs to lettering.
- **Don't** shrink Yellowtail into a small label above a heading; script completes a sign at 1.6rem or larger.
- **Don't** fall back to a photo hero over a white card grid.
- **Don't** introduce a new display face; signage is Bungee and Bungee Inline only.

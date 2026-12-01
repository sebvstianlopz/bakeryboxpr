# Bakery Box PR website: design (short)

**Intent.** A website for a bakery and coffee spot in Trujillo Alto, PR. It shows off the products and builds credibility. Its one goal is to get visitors to *have an experience with us*: visit the store, or order on DoorDash.

**Goals**
- Product showcase: coffee, breakfasts, desserts, assorted boxes.
- Trust built on the made-from-scratch, small-batch promise.
- Two clear actions throughout the page: Visítanos / Ordena en DoorDash.
- Spanish by default, with an English toggle.

**Non-goals**
- Online checkout on the site; DoorDash handles orders.
- A CMS.
- Hosting or domain setup.

**Anti-goals**
- Invented reviews, prices or claims shown as real.
- A generic template bakery look.

**Approaches considered**
1. **Static HTML/CSS/JS, single page.** Chosen: fast on phones, the owner can edit one file, and it hosts anywhere.
2. **Static site generator (Astro).** More than one page needs.
3. **Hosted builder (Webflow/Shopify).** Not requested; ties the site to a platform.

**Visual world.** "Rotulación de panadería": a hand-painted storefront. The user picked it over the rolled "Mesa de hule" direction, a challenger "Caja con faja", and the classic bakery site. Full direction contract: `.impeccable/surfaces/index-html.md`.

**Decided by the user**
- ES default with EN toggle.
- DoorDash for orders.
- Real photos and details supplied later.
- Rotulación world.

**Builder's calls**
- Open/closed computed in America/Puerto_Rico time.
- Hours, address and phone are placeholders.
- Painted SVG art stands in for photos and is tagged "Ejemplo".
- JSON-LD is generated from `content.js`.

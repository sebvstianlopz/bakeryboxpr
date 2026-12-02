# Bakery Box PR

The website for **Bakery Box PR**, a bakery and coffee spot in Trujillo Alto, Puerto Rico. It shows off what you make and gets visitors to do one of two things:
- **visit the store**, or
- **order on DoorDash**.

The look is an editorial bakery page in café brown and cream:
- the logo's "Bakery / Box" serif, set huge across the top, with your star pastry floating over it;
- pill buttons, a slide-through "Lo más pedido" row, and a big wordmark footer;
- a live **Abierto ahora / Cerrado** status that switches on its own from your opening hours, in Puerto Rico time.

The site is in Spanish, with an **ES / EN** switch in the top bar.

It's a plain static site: HTML, CSS and JavaScript, with no build step and nothing to install.

## See it on your computer

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Put in your real information: edit one file

Everything about the business lives in **`js/content.js`**. Open it and replace each line marked `TODO`:

| What | Where in `content.js` |
|---|---|
| DoorDash store link | `doordashUrl` |
| Address | `address` |
| Google Maps search (for "Cómo llegar") | `mapsQuery` |
| Phone | `phone` |
| Instagram | `instagram` |
| Opening hours (Puerto Rico time, 24h) | `hours` |
| Email (from your logo) | `email` |
| Star pastry floating over the title | `hero` |
| Featured item with its little spec sheet | `signature` |
| "Lo más pedido" products and filters | `products`, `categories` |
| Open-box photo | `boxPhoto` |
| Team and shop photos | `storyPhotos` |
| Real customer reviews | `reviews` |

### Mark details as real
At the top of `content.js` there is a `confirmed` list:
```
hours, address, phone, instagram, doordash
```
- While a detail is `false`, the page shows it with a "Horario de ejemplo" or "Ejemplo" tag and leaves it out of the search-engine data.
- Set each to `true` once you've put in the real value.

### Adding your photos

| Slot in `content.js` | What to send | Format |
|---|---|---|
| `hero.split` | Done: the split chocolate cake. It joins into one cake at the top and breaks in half as you scroll | Three layers in `assets/img/hero/`, cut from `source.webp` by `cut.py` |
| `signature.cutout` and each `products[].cutout` | Best sellers, background removed | Transparent PNG, ~1200×1200 |
| or each `products[].photo` | A normal photo of the item (fills the card) | Photo cropped 4:5, ~720×900 |
| `boxPhoto.img` | An open assorted box | Photo, ~1600×1200 |
| `storyPhotos[].img` | Your team, your shop | Photo, 4:5, ~1600px tall |

1. Copy the files into `assets/img/` (products into `assets/img/products/`).
2. Put each path in its slot, e.g. `cutout: "assets/img/products/quesito.png"`.
3. Once a slot has a real photo, its "Ejemplo" tag disappears.
4. For a review that's real, set `placeholder: false` and its "Reseña de ejemplo" tag disappears.
5. For the hero, also fill `hero.alt` in both languages, describing the photo.

Until then, line drawings in `assets/img/drawings/` stand in.

### Changing words on the page
Interface text (headings, buttons, the story) is in **`js/i18n.js`**, with Spanish under `es` and English under `en`. Keep the same keys in both.

## Files

```
index.html            page structure
css/styles.css        the café-and-cream look
js/content.js         ← your business details (edit this)
js/i18n.js            Spanish / English text
js/main.js            products, slider, hours, open/closed status, language switch, search-engine data
assets/fonts/         self-hosted fonts (Bodoni Moda, Hanken Grotesk)
assets/img/           drawings, favicon, social-share image (your photos go here too)
PRODUCT.md            what the site is for (product notes)
```

### Changing the hero cake
The hero's three layers (left half, right half, crumbs) are cut from one photo.

To use a different split pastry:
1. Shoot it on a plain light background, already split with a gap between the halves.
2. Replace `assets/img/hero/source.webp` with the new photo.
3. Run:

   ```bash
   python3 assets/img/hero/cut.py assets/img/hero/source.webp assets/img/hero
   ```

   This needs Python with Pillow, NumPy and SciPy.
4. Convert the PNGs it writes to WebP, or point `hero.split` in `content.js` at the PNGs.

To use a single, unsplit cutout instead, set `split: null` and fill in `cutout`.

## Good to know
- **Search engines:** the page builds `Bakery` structured data from `content.js`. Only details marked `true` under `confirmed` are included.
- **Logo:** recreated in type for now. Send the original file to swap it in exactly.
- **Social-share preview:** the image is `assets/img/og-image.jpg`. Retake it after adding real photos.
- **Accessibility:**
  - keyboard friendly, with a skip link and visible focus;
  - the language switch updates the page's `lang`;
  - checked with axe-core;
  - motion turns off for visitors who ask their device for reduced motion.
- **Hosting:** none is set up yet. Any static host works.

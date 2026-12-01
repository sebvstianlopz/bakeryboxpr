# Bakery Box PR

The website for **Bakery Box PR**, a bakery and coffee spot in Trujillo Alto, Puerto Rico. It shows off what you make and gets visitors to do one of two things:
- **visit the store**, or
- **order on DoorDash**.

The look is a hand-painted panadería storefront:
- *rotulación*-style sign lettering on a painted aqua wall;
- painted signboards and plaque buttons;
- a neon **ABIERTO / CERRADO** sign that switches on its own from your opening hours, in Puerto Rico time.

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
| Menu items: names and descriptions in ES and EN | `menu` |
| Featured assorted box | `box` |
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
1. Copy each photo into `assets/img/`, e.g. `assets/img/cafe-con-leche.jpg`.
2. In `content.js`, set that item's `img` to the path, e.g. `img: "assets/img/cafe-con-leche.jpg"`.
3. Once an item has a real photo, its "Ejemplo" tag disappears.
4. For a review that's real, set `placeholder: false` and its "Reseña de ejemplo" tag disappears.

Tips:
- Square or 4:5 photos look best in the menu.
- For the big shop-window picture at the top, set `hero.img`, plus `hero.alt` in both languages describing the photo.

The painted illustrations in `assets/img/art/` stand in until your photos arrive.

### Changing words on the page
Interface text (headings, buttons, the story) is in **`js/i18n.js`**, with Spanish under `es` and English under `en`. Keep the same keys in both.

## Files

```
index.html            page structure
css/styles.css        the painted-storefront look
js/content.js         ← your business details (edit this)
js/i18n.js            Spanish / English text
js/main.js            menu, hours, open/closed sign, language switch, search-engine data
assets/fonts/         self-hosted fonts (Bungee, Bungee Inline, Yellowtail, Rubik)
assets/img/           art, favicon, social-share image
PRODUCT.md            what the site is for (product notes)
```

## Good to know
- **Search engines:** the page builds `Bakery` structured data (address, hours, phone, Instagram, DoorDash order link) from `content.js`, so it stays correct when you edit that file.
- **Social-share preview:** the image is `assets/img/og-image.jpg`. Retake it after adding real photos.
- **Accessibility:**
  - keyboard friendly, with a skip link and visible focus;
  - the language switch updates the page's `lang`;
  - checked with axe-core;
  - motion turns off for visitors who ask their device for reduced motion.
- **Hosting:** none is set up yet. Any static host works.

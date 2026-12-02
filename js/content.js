/*
 * ─────────────────────────────────────────────────────────────
 *  BAKERY BOX PR · all business details live in this one file
 * ─────────────────────────────────────────────────────────────
 *  Edit the values below and save. Nothing else needs changing.
 *
 *  Anything marked TODO is a placeholder waiting for real info.
 *  Placeholders show a small "Ejemplo" tag on the page; once you
 *  add a real photo (or set `placeholder: false`) the tag goes away.
 *
 *  Photos: put your files in assets/img/ (products in assets/img/products/)
 *  and point `cutout` / `img` at them. See the Images section below.
 */
window.BAKERY = {
  name: "Bakery Box PR",

  // Flip each one to true once you've put the real value in below.
  // While false, the page marks that detail as a sample and keeps it out of
  // the search-engine data, so nobody is sent to a made-up address or hours.
  confirmed: {
    hours: false,
    address: false,
    phone: false,
    instagram: false,
    doordash: false,
  },

  // TODO: paste your DoorDash store link (open your store on doordash.com and copy the address bar).
  doordashUrl: "https://www.doordash.com/",

  // TODO: real street address.
  address: {
    street: "Calle Ejemplo #123",      // TODO
    city: "Trujillo Alto",
    region: "PR",
    postalCode: "00976",               // TODO: confirm (Trujillo Alto uses 00976 / 00977)
    country: "US",
  },

  // What Google Maps should search for when someone taps "Cómo llegar".
  // Once your business shows up on Google Maps, using its exact name works best.
  // (The storefront photo shows the shop in Plaza San Miguel.)
  mapsQuery: "Bakery Box, Plaza San Miguel, Trujillo Alto, Puerto Rico",

  // TODO: phone in international format for the tap-to-call link, and how it should look on screen.
  phone: { tel: "+17870000000", display: "(787) 000-0000" },

  // TODO: Instagram handle without the @
  instagram: "bakeryboxpr",

  // From the logo.
  email: "bakeryboxpr@gmail.com",

  // Opening hours in Puerto Rico time, 24-hour "HH:MM". null = closed that day.
  // TODO: replace with your real hours.
  hours: {
    sun: ["07:00", "14:00"],
    mon: null,
    tue: ["07:00", "17:00"],
    wed: ["07:00", "17:00"],
    thu: ["07:00", "17:00"],
    fri: ["07:00", "18:00"],
    sat: ["07:00", "18:00"],
  },

  // ── Images ────────────────────────────────────────────────
  // Cutouts = PNG photos with the background removed (transparent), ~1200px+.
  // Until a photo is set, a line drawing stands in, tagged "Ejemplo".

  // The big pastry that floats over BAKERY BOX at the top. Transparent PNG, ~2000px wide.
  hero: {
    // The cake that breaks in half as you scroll: three transparent layers cut from one photo
    // (assets/img/hero/source.webp, re-cut with assets/img/hero/cut.py). To use a single
    // un-split cutout instead, set `split: null` and put its path in `cutout`.
    split: {
      left: "assets/img/hero/left.webp",
      right: "assets/img/hero/right.webp",
      crumbs: "assets/img/hero/crumbs.webp",
      ratio: 1121 / 678,                      // width / height of the layers
    },
    cutout: "",
    drawing: "caja",
    alt: {
      es: "Pastel de chocolate con fresas y crema de chocolate, partido por la mitad",
      en: "Chocolate cake with strawberries and chocolate cream, broken in half",
    },
  },

  // The featured item in the brown "statement" band, with its little spec sheet.
  // (Boxes get their own section further down, so lead with something else here.)
  signature: {
    cutout: "",                               // e.g. "assets/img/products/cafe-con-leche.png"
    drawing: "cafe",
    name: { es: "Café con leche", en: "Café con leche" },
    specs: [
      { label: { es: "Lleva", en: "Made with" }, value: { es: "Café colado y leche espumosa", en: "Brewed coffee and steamed milk" } },
      { label: { es: "Ideal para", en: "Made for" }, value: { es: "Empezar la mañana", en: "Starting the morning" } },
      { label: { es: "Perfecto con", en: "Perfect with" }, value: { es: "Una mallorca", en: "A mallorca" } },
    ],
    placeholder: true,
  },

  // Menu filters, in this order.
  categories: [
    { id: "cafe", title: { es: "Café", en: "Coffee" } },
    { id: "desayunos", title: { es: "Desayunos", en: "Breakfast" } },
    { id: "postres", title: { es: "Postres", en: "Desserts" } },
    { id: "cajas", title: { es: "Cajas", en: "Boxes" } },
  ],

  // "Lo más pedido": the sliding row of products.
  // Each product takes one of:
  //   photo:  a normal photo; it fills the card (crop to 4:5, ~720×900)
  //   cutout: a transparent PNG; it stands on the little stand
  //   drawing + placeholder: true  (a sample, until there is a photo)
  // Filters with no products are hidden automatically.
  // TODO (owner): confirm the names and descriptions; they were written from the photos.
  products: [
    { cat: "desayunos", photo: "assets/img/photos/pancakes-calabaza.jpg",
      name: { es: "Pancakes de calabaza", en: "Pumpkin pancakes" },
      desc: { es: "Con nueces, canela y un hilo de glaseado.", en: "With walnuts, cinnamon and a drizzle of icing." } },
    { cat: "postres", photo: "assets/img/photos/tarta-chocolate-coco.jpg",
      name: { es: "Tarta de chocolate y coco", en: "Chocolate & coconut mousse tart" },
      desc: { es: "Mousse en forma de corazón sobre tarta de chocolate.", en: "A heart of mousse on a chocolate tart." } },
    { cat: "postres", photo: "assets/img/photos/donas.jpg",
      name: { es: "Donas", en: "Doughnuts" },
      desc: { es: "Cubiertas a lo grande: chocolate, nueces, cereal y más.", en: "Loaded: chocolate, nuts, cereal and more." } },
    { cat: "postres", photo: "assets/img/photos/bizcocho-calabaza.jpg",
      name: { es: "Bizcocho de calabaza", en: "Pumpkin cake" },
      desc: { es: "Capas suaves con crema batida.", en: "Soft layers with whipped frosting." } },
  ],

  // The photo in the brown "Cajas" band. Normal photo, 4:3.
  boxPhoto: {
    img: "assets/img/photos/vitrina.jpg",
    alt: { es: "Tartaletas, mousses y postres en la vitrina de Bakery Box", en: "Tartlets, mousses and desserts in the Bakery Box display case" },
  },

  // Two photos for the story section, 4:5. TODO: a photo of the team (people at work).
  storyPhotos: [
    { img: "", drawing: "gorro", alt: { es: "El equipo de Bakery Box en el obrador", en: "The Bakery Box team at work" }, label: { es: "Foto del equipo", en: "Team photo" } },
    { img: "assets/img/photos/tienda.jpg", drawing: "tienda", alt: { es: "El letrero de Bakery Box en Plaza San Miguel, Trujillo Alto", en: "The Bakery Box sign at Plaza San Miguel, Trujillo Alto" }, label: { es: "Foto del local", en: "Shop photo" } },
  ],

  // TODO: paste three real reviews (Google, Facebook or Instagram) with permission.
  reviews: [
    { quote: { es: "Texto de una reseña real de un cliente va aquí.", en: "A real customer review goes here." }, author: "Nombre del cliente", placeholder: true },
    { quote: { es: "Otra reseña real: qué pidieron y por qué volvieron.", en: "Another real review: what they ordered and why they came back." }, author: "Nombre del cliente", placeholder: true },
    { quote: { es: "Una tercera reseña, idealmente sobre una caja surtida.", en: "A third review, ideally about an assorted box." }, author: "Nombre del cliente", placeholder: true },
  ],
};

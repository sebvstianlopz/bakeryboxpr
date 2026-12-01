/*
 * ─────────────────────────────────────────────────────────────
 *  BAKERY BOX PR · all business details live in this one file
 * ─────────────────────────────────────────────────────────────
 *  Edit the values below and save. Nothing else needs changing.
 *
 *  Anything marked TODO is a placeholder waiting for real info.
 *  Placeholders show a small "Ejemplo" tag on the page; once you
 *  set `placeholder: false` (or add a real `img`) the tag goes away.
 *
 *  Photos: put your files in assets/img/ and point `img` at them,
 *  e.g.  img: "assets/img/cafe-con-leche.jpg"
 *  Square-ish photos (1:1 or 4:5) work best for the menu.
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
  mapsQuery: "Bakery Box PR, Trujillo Alto, Puerto Rico",

  // TODO: phone in international format for the tap-to-call link, and how it should look on screen.
  phone: { tel: "+17870000000", display: "(787) 000-0000" },

  // TODO: Instagram handle without the @
  instagram: "bakeryboxpr",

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

  // The big picture in the shop window at the top. Leave img empty to show the painted art.
  hero: { img: "", alt: { es: "", en: "" } },

  // The menu board. Categories show in this order.
  // TODO: replace names, descriptions and art with your real products and photos.
  menu: [
    {
      id: "cafe",
      title: { es: "Café", en: "Coffee" },
      items: [
        {
          name: { es: "Café con leche", en: "Café con leche" },
          desc: { es: "Colado fuerte, leche espumosa.", en: "Strong-brewed, with steamed milk." },
          art: "assets/img/art/cafe-con-leche.svg", img: "", placeholder: true,
        },
        {
          name: { es: "Cortadito", en: "Cortadito" },
          desc: { es: "Espresso cortado con un chin de leche.", en: "Espresso cut with a splash of milk." },
          art: "assets/img/art/cortadito.svg", img: "", placeholder: true,
        },
      ],
    },
    {
      id: "desayunos",
      title: { es: "Desayunos", en: "Breakfast" },
      items: [
        {
          name: { es: "Mallorca", en: "Mallorca" },
          desc: { es: "Suavecita, con azúcar en polvo.", en: "Soft sweet bun, dusted with powdered sugar." },
          art: "assets/img/art/mallorca.svg", img: "", placeholder: true,
        },
        {
          name: { es: "Sándwich de desayuno", en: "Breakfast sandwich" },
          desc: { es: "Jamón, queso y huevo en pan de la casa.", en: "Ham, egg and cheese on house bread." },
          art: "assets/img/art/sandwich.svg", img: "", placeholder: true,
        },
      ],
    },
    {
      id: "postres",
      title: { es: "Postres", en: "Desserts" },
      items: [
        {
          name: { es: "Quesito", en: "Quesito" },
          desc: { es: "Hojaldre con queso crema.", en: "Flaky pastry filled with sweet cream cheese." },
          art: "assets/img/art/quesito.svg", img: "", placeholder: true,
        },
        {
          name: { es: "Flan", en: "Flan" },
          desc: { es: "Cremoso, con caramelo.", en: "Silky custard under caramel." },
          art: "assets/img/art/flan.svg", img: "", placeholder: true,
        },
      ],
    },
  ],

  // The featured box (the namesake). Shown large under the menu board.
  box: {
    name: { es: "Cajas surtidas", en: "Assorted boxes" },
    desc: {
      es: "Una caja con lo mejor de la vitrina, lista para compartir en casa, llevar a la oficina o regalar.",
      en: "A box of the best from our display case, ready to share at home, bring to the office or give as a gift.",
    },
    art: "assets/img/art/caja.svg", img: "", placeholder: true,
  },

  // Two photos for the "Hecho desde cero" story section. TODO: your team and your shop.
  storyPhotos: [
    { img: "", alt: { es: "El equipo de Bakery Box en el obrador", en: "The Bakery Box team at work" }, label: { es: "Foto del equipo", en: "Team photo" } },
    { img: "", alt: { es: "El local de Bakery Box en Trujillo Alto", en: "The Bakery Box shop in Trujillo Alto" }, label: { es: "Foto del local", en: "Shop photo" } },
  ],

  // TODO: paste three real reviews (Google, Facebook or Instagram) with permission.
  reviews: [
    { quote: { es: "Texto de una reseña real de un cliente va aquí.", en: "A real customer review goes here." }, author: "Nombre del cliente", placeholder: true },
    { quote: { es: "Otra reseña real: qué pidieron y por qué volvieron.", en: "Another real review: what they ordered and why they came back." }, author: "Nombre del cliente", placeholder: true },
    { quote: { es: "Una tercera reseña, idealmente sobre una caja surtida.", en: "A third review, ideally about an assorted box." }, author: "Nombre del cliente", placeholder: true },
  ],
};

/* SITE SETTINGS — photos, links, show/hide sections, products, testimonials.
   Texts live in content/en.js and content/ru.js. Empty value = "not provided yet". */
window.SITE_CONFIG = {
  siteUrl: "https://psychologist-website.kiselevskimark.workers.dev",          // e.g. "https://your-domain.com" (then run: node tools/build.js)
  formEndpoint: "",     // URL of a form service that accepts JSON POST (e.g. Formspree)
  bookingUrl: "",       // future online booking page; if set, "Book" buttons open it
  contactEmail: "",     // public e-mail, shown in Contact and Legal
  social: [],           // [{ label: "LinkedIn", url: "https://..." }]

  photos: {
    hero: "assets/images/valeria-hero.webp",   // "assets/images/valeria-hero.webp" (portrait, about 1200×1500)
    about: "assets/images/valeria-about.webp",  // about 1200×1500
    contact: "assets/images/valeria-contact.webp"  // next to the form; "" hides it
  },

  sections: {           // false hides the section and its menu links
    products: true,
    testimonials: true
  },

  // { image: "assets/images/x.webp", en: "Caption", ru: "Подпись" }
  diplomas: [],
  certificates: [],

  /* Product:
     { image: "assets/images/guide.webp", price: "€…", buyUrl: "https://…",
       en: { title: "…", description: "…" }, ru: { title: "…", description: "…" } } */
  products: [],

  /* Testimonial (only real ones, with the client's permission):
     { photo: "assets/images/client.webp", name: "…",
       en: { story: "…", result: "…" }, ru: { story: "…", result: "…" } } */
  testimonials: []
};

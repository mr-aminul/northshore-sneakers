export const shop = {
  name: "Northshore Sneakers",
  shortName: "Northshore",
  tagline: "Limited drops and daily classics for Edgewater",
  city: "Edgewater, Chicago",
  address: "5820 N Broadway, Edgewater, Chicago, IL 60660",
  phone: "(773) 555-0142",
  phoneHref: "tel:+17735550142",
  email: "hello@northshoresneakers.demo",
  whatsapp: "+17735550142",
  whatsappHref:
    "https://wa.me/17735550142?text=Hi%20Northshore%20Sneakers%20—%20I%20want%20to%20check%20a%20size",
  hours: [
    { day: "Monday – Saturday", time: "11:00 AM – 7:00 PM" },
    { day: "Sunday", time: "12:00 PM – 5:00 PM" },
  ],
};

export type Sneaker = {
  id: string;
  name: string;
  brand: string;
  collection: "Drops" | "Classics" | "Lifestyle";
  price: number;
  sizes: number[];
  blurb: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
};

export const sneakers: Sneaker[] = [
  {
    id: "harbor-runner-volt",
    name: "Harbor Runner Volt",
    brand: "Northshore Edit",
    collection: "Drops",
    price: 148,
    sizes: [7, 8, 9, 10, 11, 12],
    blurb: "Lightweight trainer with chalk mesh and a sharp volt midsole.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Red performance sneaker on a gradient backdrop",
    featured: true,
  },
  {
    id: "lakefront-low",
    name: "Lakefront Low",
    brand: "Northshore Edit",
    collection: "Drops",
    price: 132,
    sizes: [7, 8, 9, 10, 11],
    blurb: "Court-inspired low with gum sole and soft chalk leather.",
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Green and white sneaker on a pink surface",
    featured: true,
  },
  {
    id: "midnight-court",
    name: "Midnight Court",
    brand: "Apex Lane",
    collection: "Classics",
    price: 118,
    sizes: [8, 9, 10, 11, 12],
    blurb: "Everyday black leather court shoe built for all-day pavement.",
    image:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Black Nike sneaker on a white pedestal",
    featured: true,
  },
  {
    id: "edgewater-hi",
    name: "Edgewater Hi",
    brand: "Northshore Edit",
    collection: "Lifestyle",
    price: 156,
    sizes: [7, 8, 9, 10, 11],
    blurb: "High-top with canvas panels and a quiet ink outsole.",
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Classic canvas high-top sneakers",
  },
  {
    id: "broadway-slip",
    name: "Broadway Slip",
    brand: "Coast Form",
    collection: "Lifestyle",
    price: 98,
    sizes: [6, 7, 8, 9, 10],
    blurb: "Soft knit slip-on for errands between Sheridan and the lake.",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "White and pastel lifestyle sneakers",
  },
  {
    id: "signal-trail",
    name: "Signal Trail",
    brand: "Apex Lane",
    collection: "Drops",
    price: 164,
    sizes: [8, 9, 10, 11, 12],
    blurb: "Trail-ready cushioning with reflective stitch for night walks.",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "White sneaker pair photographed from above",
  },
  {
    id: "chalk-classic",
    name: "Chalk Classic",
    brand: "Coast Form",
    collection: "Classics",
    price: 110,
    sizes: [7, 8, 9, 10, 11, 12],
    blurb: "Clean white leather staple that pairs with everything denim.",
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "White leather sneakers on concrete",
  },
  {
    id: "riviera-mule",
    name: "Riviera Mule",
    brand: "Northshore Edit",
    collection: "Lifestyle",
    price: 88,
    sizes: [6, 7, 8, 9, 10],
    blurb: "Open-back summer mule with cork footbed and chalk suede.",
    image:
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Colorful sneakers arranged in a row",
  },
];

export const collections = ["Drops", "Classics", "Lifestyle"] as const;

export const heroImage =
  "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=2000&q=80";

export const aboutImage =
  "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=1600&q=80";

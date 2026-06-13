export type ProductVariant = {
  id: string;
  label: string;
  type: "size" | "color";
  value: string; // hex for color, label for size
  stock: number;
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string; // category slug
  brand: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  images: string[];
  sizes?: string[];
  colors?: { label: string; value: string }[];
  stock: number;
  shortDescription: string;
  description: string;
  specs: Record<string, string>;
  shipping: string;
  returns: string;
  tags: string[];
  reviews: Review[];
  featured?: boolean;
  newArrival?: boolean;
};

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

export const PRODUCTS: Product[] = [
  {
    id: "p-001",
    slug: "noir-belmont-tote",
    name: "Belmont Tote",
    category: "leather",
    brand: "Maison Noir",
    price: 1480,
    currency: "EUR",
    rating: 4.8,
    reviewCount: 127,
    images: [
      img("photo-1590874103328-eac38a683ce7"),
      img("photo-1548036328-c9fa89d128fa"),
      img("photo-1584917865442-de89df76afd3"),
    ],
    colors: [
      { label: "Noir", value: "#0B0B0C" },
      { label: "Cognac", value: "#7B4B2A" },
      { label: "Bone", value: "#E8E0D2" },
    ],
    stock: 8,
    shortDescription: "Vegetable-tanned calfskin, hand-stitched in Florence.",
    description:
      "The Belmont is shaped from a single panel of vegetable-tanned calfskin, finished by hand in a small Tuscan atelier. Solid brass hardware. Suede-lined interior with a single zipped pocket. Designed to soften and patina with use.",
    specs: {
      Material: "Vegetable-tanned calfskin",
      Lining: "Italian suede",
      Hardware: "Solid brass, brushed",
      Dimensions: "38 × 30 × 14 cm",
      Origin: "Made in Italy",
    },
    shipping:
      "Complimentary express delivery on orders above €250. Dispatched within 48 hours.",
    returns: "30-day returns. Lifetime repair service included.",
    tags: ["bestseller", "handmade"],
    featured: true,
    reviews: [
      {
        id: "r1",
        author: "Élise R.",
        rating: 5,
        date: "2025-08-12",
        title: "Quietly perfect",
        body: "It is the only bag I carry now. The leather has begun to warm beautifully.",
      },
      {
        id: "r2",
        author: "Mark D.",
        rating: 5,
        date: "2025-09-02",
        title: "Investment piece",
        body: "Construction is on a different level. Worth every euro.",
      },
    ],
  },
  {
    id: "p-002",
    slug: "noir-archive-wallet",
    name: "Archive Bifold Wallet",
    category: "leather",
    brand: "Maison Noir",
    price: 320,
    currency: "EUR",
    rating: 4.7,
    reviewCount: 89,
    images: [img("photo-1627123424574-724758594e93"), img("photo-1627123424574-724758594e93")],
    colors: [
      { label: "Noir", value: "#0B0B0C" },
      { label: "Oxblood", value: "#4A1B1B" },
    ],
    stock: 22,
    shortDescription: "Slim bifold in vegetable-tanned calfskin.",
    description:
      "Six card slots, two bill compartments, no superfluous detail. Hand-burnished edges in champagne wax.",
    specs: {
      Material: "Vegetable-tanned calfskin",
      Slots: "6 card, 2 bill",
      Dimensions: "11 × 9 cm",
      Origin: "Made in Italy",
    },
    shipping: "Complimentary express delivery on orders above €250.",
    returns: "30-day returns. Lifetime repair service included.",
    tags: ["essential"],
    featured: true,
    reviews: [],
  },
  {
    id: "p-003",
    slug: "noir-monolith-vase",
    name: "Monolith Vase",
    category: "objects",
    brand: "Atelier Noir",
    price: 540,
    currency: "EUR",
    rating: 4.9,
    reviewCount: 41,
    images: [img("photo-1513519245088-0e12902e5a38"), img("photo-1513519245088-0e12902e5a38")],
    sizes: ["Small", "Medium", "Large"],
    stock: 14,
    shortDescription: "Hand-thrown stoneware, smoke-fired finish.",
    description:
      "Each Monolith is thrown by a single ceramicist in Kyoto and smoke-fired to produce a unique surface. No two pieces are alike.",
    specs: {
      Material: "Stoneware",
      Finish: "Smoke-fired matte",
      Origin: "Made in Japan",
    },
    shipping: "Carefully packed. Ships within 5 days.",
    returns: "30-day returns on undamaged pieces.",
    tags: ["limited"],
    featured: true,
    newArrival: true,
    reviews: [
      {
        id: "r3",
        author: "Aiko T.",
        rating: 5,
        date: "2025-10-01",
        title: "Sculptural",
        body: "Sits like a piece of architecture on the console.",
      },
    ],
  },
  {
    id: "p-004",
    slug: "noir-brass-candle-holder",
    name: "Solène Brass Candle Holder",
    category: "objects",
    brand: "Atelier Noir",
    price: 285,
    currency: "EUR",
    rating: 4.6,
    reviewCount: 58,
    images: [img("photo-1602874801007-bd458bb1b8b6"), img("photo-1602874801007-bd458bb1b8b6")],
    stock: 30,
    shortDescription: "Solid cast brass, hand-polished.",
    description:
      "Cast in a single pour and finished by hand. Develops a soft living patina over time.",
    specs: {
      Material: "Solid cast brass",
      Height: "22 cm",
      Origin: "Made in France",
    },
    shipping: "Ships within 48 hours.",
    returns: "30-day returns.",
    tags: ["new"],
    newArrival: true,
    reviews: [],
  },
  {
    id: "p-005",
    slug: "noir-onyx-eau-de-parfum",
    name: "Onyx — Eau de Parfum",
    category: "fragrance",
    brand: "Maison Noir",
    price: 220,
    currency: "EUR",
    rating: 4.8,
    reviewCount: 312,
    images: [img("photo-1592945403244-b3fbafd7f539"), img("photo-1592945403244-b3fbafd7f539")],
    sizes: ["50ml", "100ml"],
    stock: 60,
    shortDescription: "Vetiver, oud, and a thread of black pepper.",
    description:
      "Composed in Grasse by perfumer Claire Beaumont. A study in restraint — vetiver and oud held together by a single dark spice.",
    specs: {
      Notes: "Black pepper, vetiver, oud, ambergris",
      Concentration: "Eau de parfum, 18%",
      Origin: "Made in France",
    },
    shipping: "Ships within 48 hours.",
    returns: "Unopened only, within 30 days.",
    tags: ["bestseller"],
    featured: true,
    reviews: [
      {
        id: "r4",
        author: "Henri P.",
        rating: 5,
        date: "2025-07-22",
        title: "Effortless",
        body: "Wears close to the skin. Exactly what I was looking for.",
      },
    ],
  },
  {
    id: "p-006",
    slug: "noir-velours-eau-de-parfum",
    name: "Velours — Eau de Parfum",
    category: "fragrance",
    brand: "Maison Noir",
    price: 220,
    currency: "EUR",
    rating: 4.7,
    reviewCount: 198,
    images: [img("photo-1541643600914-78b084683601"), img("photo-1541643600914-78b084683601")],
    sizes: ["50ml", "100ml"],
    stock: 45,
    shortDescription: "Iris, suede, and warm tonka.",
    description:
      "A powdered iris laid over a suede accord. Soft, intimate, undeniably present.",
    specs: {
      Notes: "Iris, suede, tonka, sandalwood",
      Concentration: "Eau de parfum, 18%",
    },
    shipping: "Ships within 48 hours.",
    returns: "Unopened only, within 30 days.",
    tags: ["editor"],
    reviews: [],
  },
  {
    id: "p-007",
    slug: "noir-meridian-automatic",
    name: "Meridian Automatic",
    category: "horology",
    brand: "Maison Noir Horlogerie",
    price: 4850,
    compareAtPrice: 5400,
    currency: "EUR",
    rating: 4.9,
    reviewCount: 36,
    images: [img("photo-1523275335684-37898b6baf30"), img("photo-1524805444758-089113d48a6d")],
    colors: [
      { label: "Onyx Dial", value: "#111114" },
      { label: "Champagne Dial", value: "#C9A961" },
    ],
    stock: 4,
    shortDescription: "39mm automatic. Sapphire on both sides.",
    description:
      "A quiet dress watch with an in-house automatic movement. 39mm steel case with a sapphire caseback to display the rotor, finished in Geneva stripes.",
    specs: {
      Movement: "Automatic, 42h reserve",
      Case: "316L steel, 39mm",
      Crystal: "Sapphire, anti-reflective",
      "Water resistance": "50m",
      Origin: "Assembled in Switzerland",
    },
    shipping: "Insured express delivery, 3 days.",
    returns: "14-day returns. Two-year warranty.",
    tags: ["limited", "in-house"],
    featured: true,
    reviews: [
      {
        id: "r5",
        author: "Theo K.",
        rating: 5,
        date: "2025-09-19",
        title: "Restraint, done right",
        body: "Comfortable, legible, beautifully finished. The kind of watch you forget you have on.",
      },
    ],
  },
  {
    id: "p-008",
    slug: "noir-aubade-chronograph",
    name: "Aubade Chronograph",
    category: "horology",
    brand: "Maison Noir Horlogerie",
    price: 6200,
    currency: "EUR",
    rating: 4.8,
    reviewCount: 21,
    images: [img("photo-1524805444758-089113d48a6d"), img("photo-1523275335684-37898b6baf30")],
    stock: 3,
    shortDescription: "Column-wheel chronograph, 41mm.",
    description:
      "A column-wheel chronograph with a vertical clutch. Finished by hand and adjusted to chronometer standards.",
    specs: {
      Movement: "Automatic chronograph, 60h reserve",
      Case: "316L steel, 41mm",
      Crystal: "Sapphire, anti-reflective",
    },
    shipping: "Insured express delivery, 3 days.",
    returns: "14-day returns.",
    tags: ["limited"],
    reviews: [],
  },
  {
    id: "p-009",
    slug: "noir-nappa-card-case",
    name: "Nappa Card Case",
    category: "leather",
    brand: "Maison Noir",
    price: 180,
    currency: "EUR",
    rating: 4.5,
    reviewCount: 142,
    images: [img("photo-1627123424574-724758594e93"), img("photo-1627123424574-724758594e93")],
    colors: [
      { label: "Noir", value: "#0B0B0C" },
      { label: "Camel", value: "#A87C5A" },
    ],
    stock: 50,
    shortDescription: "Soft nappa, four card slots.",
    description: "A pocket-thin card case in supple Italian nappa.",
    specs: { Material: "Italian nappa", Slots: "4 card" },
    shipping: "Ships within 48 hours.",
    returns: "30-day returns.",
    tags: ["essential"],
    reviews: [],
  },
  {
    id: "p-010",
    slug: "noir-cendres-incense",
    name: "Cendres Incense — 50 sticks",
    category: "fragrance",
    brand: "Atelier Noir",
    price: 65,
    currency: "EUR",
    rating: 4.6,
    reviewCount: 78,
    images: [img("photo-1602874801007-bd458bb1b8b6"), img("photo-1602874801007-bd458bb1b8b6")],
    stock: 120,
    shortDescription: "Cypress, cedar, smoked resin.",
    description: "Hand-rolled in Kyoto. Burns cleanly for 25 minutes.",
    specs: { Burn: "25 minutes per stick", Quantity: "50 sticks" },
    shipping: "Ships within 48 hours.",
    returns: "Unopened only.",
    tags: ["new"],
    newArrival: true,
    reviews: [],
  },
  {
    id: "p-011",
    slug: "noir-marble-tray",
    name: "Carrara Marble Tray",
    category: "objects",
    brand: "Atelier Noir",
    price: 195,
    currency: "EUR",
    rating: 4.4,
    reviewCount: 33,
    images: [img("photo-1513519245088-0e12902e5a38"), img("photo-1513519245088-0e12902e5a38")],
    sizes: ["Small", "Large"],
    stock: 25,
    shortDescription: "Hand-cut Carrara, soft-edged.",
    description: "Cut from a single block of Italian Carrara, with hand-eased edges.",
    specs: { Material: "Carrara marble", Origin: "Italy" },
    shipping: "Ships within 5 days.",
    returns: "30-day returns.",
    tags: ["essential"],
    reviews: [],
  },
  {
    id: "p-012",
    slug: "noir-leather-belt",
    name: "Sartorial Leather Belt",
    category: "leather",
    brand: "Maison Noir",
    price: 240,
    currency: "EUR",
    rating: 4.7,
    reviewCount: 64,
    images: [img("photo-1548036328-c9fa89d128fa"), img("photo-1548036328-c9fa89d128fa")],
    sizes: ["80", "85", "90", "95", "100"],
    colors: [
      { label: "Noir", value: "#0B0B0C" },
      { label: "Cognac", value: "#7B4B2A" },
    ],
    stock: 40,
    shortDescription: "Single-piece calfskin with brass buckle.",
    description: "Cut from a single piece of vegetable-tanned calfskin. Solid brass buckle.",
    specs: { Material: "Vegetable-tanned calfskin", Buckle: "Solid brass" },
    shipping: "Ships within 48 hours.",
    returns: "30-day returns.",
    tags: ["essential"],
    reviews: [],
  },
];

export const BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();

export const findProductBySlug = (slug: string) =>
  PRODUCTS.find((p) => p.slug === slug);

export const findProductById = (id: string) =>
  PRODUCTS.find((p) => p.id === id);
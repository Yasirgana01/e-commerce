export type Category = {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "leather",
    name: "Leather",
    slug: "leather",
    tagline: "Hand-finished in Florence",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "objects",
    name: "Objects",
    slug: "objects",
    tagline: "Sculpted for the everyday",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "fragrance",
    name: "Fragrance",
    slug: "fragrance",
    tagline: "Composed in Grasse",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "horology",
    name: "Horology",
    slug: "horology",
    tagline: "Quiet mechanical complication",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
  },
];
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Heart, Minus, Plus, Star } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductCard } from "@/components/site/ProductCard";
import { ImageWithFallback } from "@/components/site/ImageWithFallback";
import { findProductBySlug, PRODUCTS } from "@/data/products";
import { formatPrice, formatDate } from "@/lib/format";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";

const Product = () => {
  const { slug = "" } = useParams();
  const product = findProductBySlug(slug);
  const { addLine, openDrawer } = useCart();
  const { has, toggle } = useWishlist();

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState<string | undefined>(product?.sizes?.[0]);
  const [color, setColor] = useState<string | undefined>(product?.colors?.[0]?.label);
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>("description");

  useEffect(() => {
    if (product) {
      // SEO — JSON-LD
      const ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.text = JSON.stringify({
        "@context": "https://schema.org/",
        "@type": "Product",
        name: product.name,
        image: product.images,
        description: product.shortDescription,
        brand: { "@type": "Brand", name: product.brand },
        offers: {
          "@type": "Offer",
          priceCurrency: product.currency,
          price: product.price,
          availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        },
        aggregateRating: product.reviewCount > 0
          ? { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount }
          : undefined,
      });
      document.head.appendChild(ld);
      document.title = `${product.name} — Maison Noir`;
      return () => { ld.remove(); };
    }
  }, [product]);

  const related = useMemo(
    () => PRODUCTS.filter((p) => product && p.category === product.category && p.id !== product.id).slice(0, 4),
    [product],
  );

  if (!product) {
    return (
      <SiteLayout>
        <div className="container-luxe py-32 text-center">
          <p className="eyebrow-muted">Not found</p>
          <h1 className="mt-3 font-display text-5xl font-light">This piece is no longer available.</h1>
          <Link to="/category/all" className="mt-8 inline-block border border-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
            Return to the collection
          </Link>
        </div>
      </SiteLayout>
    );
  }

  const wished = has(product.id);

  const onAdd = () => {
    addLine({ productId: product.id, quantity: qty, variant: { size, color } });
    toast.success(`${product.name} added to bag`, {
      description: [color, size].filter(Boolean).join(" · ") || undefined,
    });
    openDrawer();
  };

  return (
    <SiteLayout>
      <div className="container-luxe pt-10 md:pt-14 pb-24">
        <nav aria-label="Breadcrumb" className="eyebrow-muted">
          <Link to="/" className="hover:text-primary">Home</Link> <span className="mx-2">/</span>
          <Link to={`/category/${product.category}`} className="hover:text-primary capitalize">{product.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
          {/* Gallery */}
          <div className="grid gap-4 md:grid-cols-[80px_1fr]">
            <div className="hidden md:flex flex-col gap-3 order-1">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`aspect-square w-20 overflow-hidden border bg-surface ${
                    activeImage === i ? "border-primary" : "border-border/15 hover:border-border/40"
                  }`}
                >
                  <ImageWithFallback src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <div className="order-2 aspect-[4/5] overflow-hidden bg-surface">
              <ImageWithFallback
                src={product.images[activeImage]}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-600 ease-luxe hover:scale-[1.04]"
              />
            </div>
            <div className="md:hidden order-3 flex gap-3 overflow-x-auto">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`aspect-square w-20 flex-shrink-0 overflow-hidden border bg-surface ${
                    activeImage === i ? "border-primary" : "border-border/15"
                  }`}
                >
                  <ImageWithFallback src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">{product.brand}</p>
            <h1 className="mt-3 font-display text-4xl font-light leading-[1.05] md:text-5xl">{product.name}</h1>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating) ? "fill-primary" : ""}`} strokeWidth={1.25} />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">
                {product.rating.toFixed(1)} · {product.reviewCount} reviews
              </span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-3xl text-primary">{formatPrice(product.price, product.currency)}</span>
              {product.compareAtPrice && (
                <span className="text-muted-foreground line-through">{formatPrice(product.compareAtPrice, product.currency)}</span>
              )}
            </div>

            <p className="mt-6 text-base text-muted-foreground">{product.shortDescription}</p>

            {product.colors && (
              <div className="mt-8">
                <p className="eyebrow-muted">Colour · {color}</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.label}
                      onClick={() => setColor(c.label)}
                      aria-label={c.label}
                      title={c.label}
                      className={`h-9 w-9 border-2 transition-colors ${
                        color === c.label ? "border-primary" : "border-border/15 hover:border-border/40"
                      }`}
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.sizes && (
              <div className="mt-8">
                <p className="eyebrow-muted">Size · {size}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`min-w-14 border px-4 py-3 text-xs uppercase tracking-[0.14em] transition-colors ${
                        size === s ? "border-primary text-primary" : "border-border/15 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-10 flex items-stretch gap-3">
              <div className="inline-flex items-center border border-border/15">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="grid h-12 w-12 place-items-center text-muted-foreground hover:text-primary">
                  <Minus className="h-3.5 w-3.5" strokeWidth={1.25} />
                </button>
                <span className="w-10 text-center text-sm">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity" className="grid h-12 w-12 place-items-center text-muted-foreground hover:text-primary">
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.25} />
                </button>
              </div>
              <button
                onClick={onAdd}
                className="flex-1 bg-primary px-6 py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground transition-all duration-250 ease-luxe hover:bg-primary-hover hover:tracking-[0.22em]"
              >
                Add to Bag
              </button>
              <button
                onClick={() => { const next = toggle(product.id); toast(next ? "Added to wishlist" : "Removed from wishlist"); }}
                aria-label="Add to wishlist"
                aria-pressed={wished}
                className="grid h-[52px] w-[52px] place-items-center border border-primary text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Heart className={`h-4 w-4 ${wished ? "fill-primary-foreground" : ""}`} strokeWidth={1.25} />
              </button>
            </div>

            <p className="mt-4 text-xs text-muted-foreground">
              {product.stock > 0 ? `In stock — ships within 48 hours.` : "Currently unavailable."}
            </p>

            <div className="my-10 hairline" />

            {/* Accordion */}
            <div className="divide-y divide-border/10 border-y border-border/10">
              {[
                { id: "description", title: "Description", body: <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p> },
                { id: "specs", title: "Specifications", body: (
                  <dl className="grid grid-cols-[140px_1fr] gap-y-2 text-sm">
                    {Object.entries(product.specs).map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt className="text-muted-foreground">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                )},
                { id: "shipping", title: "Shipping", body: <p className="text-sm text-muted-foreground leading-relaxed">{product.shipping}</p> },
                { id: "returns", title: "Returns", body: <p className="text-sm text-muted-foreground leading-relaxed">{product.returns}</p> },
              ].map((row) => {
                const open = openAccordion === row.id;
                return (
                  <div key={row.id}>
                    <button
                      onClick={() => setOpenAccordion(open ? null : row.id)}
                      className="flex w-full items-center justify-between py-5 text-left"
                      aria-expanded={open}
                    >
                      <span className="font-display text-lg font-light">{row.title}</span>
                      <span className="text-primary">{open ? <Minus className="h-4 w-4" strokeWidth={1.25} /> : <Plus className="h-4 w-4" strokeWidth={1.25} />}</span>
                    </button>
                    {open && <div className="pb-6">{row.body}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Reviews */}
        {product.reviews.length > 0 && (
          <section className="mt-24">
            <p className="eyebrow">Voices</p>
            <h2 className="mt-3 font-display text-3xl font-light md:text-4xl">From those who carry it.</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {product.reviews.map((r) => (
                <article key={r.id} className="border border-border/10 bg-surface p-8">
                  <div className="flex items-center gap-1 text-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? "fill-primary" : ""}`} strokeWidth={1.25} />
                    ))}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-light">{r.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{r.body}</p>
                  <p className="mt-4 eyebrow-muted">{r.author} · {formatDate(r.date)}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-24">
            <p className="eyebrow">You may also like</p>
            <h2 className="mt-3 font-display text-3xl font-light md:text-4xl">From the same house.</h2>
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </SiteLayout>
  );
};

export default Product;

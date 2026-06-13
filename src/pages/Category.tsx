import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductCard } from "@/components/site/ProductCard";
import { CATEGORIES } from "@/data/categories";
import { BRANDS, PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/format";

type SortKey = "relevance" | "price-asc" | "price-desc" | "newest" | "rating";

const Category = () => {
  const { slug = "all" } = useParams();
  const category = CATEGORIES.find((c) => c.slug === slug);
  const all = slug === "all";

  const [sort, setSort] = useState<SortKey>("relevance");
  const [maxPrice, setMaxPrice] = useState<number>(7000);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [brands, setBrands] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const list = PRODUCTS.filter((p) => (all ? true : p.category === slug))
      .filter((p) => p.price <= maxPrice)
      .filter((p) => p.rating >= minRating)
      .filter((p) => (inStockOnly ? p.stock > 0 : true))
      .filter((p) => (brands.length === 0 ? true : brands.includes(p.brand)));

    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "newest": list.sort((a, b) => Number(!!b.newArrival) - Number(!!a.newArrival)); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      default: break;
    }
    return list;
  }, [slug, all, sort, maxPrice, minRating, inStockOnly, brands]);

  const title = all ? "The Collection" : category?.name ?? "Not found";
  const tagline = all ? "All houses, all disciplines." : category?.tagline ?? "";

  const toggleBrand = (b: string) =>
    setBrands((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));

  return (
    <SiteLayout>
      <header className="container-luxe pt-12 pb-10 md:pt-20 md:pb-16">
        <nav aria-label="Breadcrumb" className="eyebrow-muted">
          <Link to="/" className="hover:text-primary">Home</Link> <span className="mx-2">/</span>
          <Link to="/category/all" className="hover:text-primary">Shop</Link>
          {!all && category && (<>
            <span className="mx-2">/</span>
            <span className="text-foreground">{category.name}</span>
          </>)}
        </nav>
        <div className="mt-6 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{tagline}</p>
            <h1 className="mt-3 font-display text-5xl font-light md:text-6xl">{title}</h1>
          </div>
          <p className="hidden text-sm text-muted-foreground md:block">{filtered.length} pieces</p>
        </div>
      </header>

      <div className="container-luxe pb-32">
        <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
          {/* Filters — sidebar on desktop, drawer on mobile */}
          <aside
            className={`fixed inset-0 z-[60] bg-background/95 backdrop-blur-md p-6 overflow-y-auto transition-opacity duration-450 ${
              filtersOpen ? "opacity-100" : "pointer-events-none opacity-0"
            } lg:static lg:p-0 lg:bg-transparent lg:opacity-100 lg:pointer-events-auto`}
          >
            <div className="flex items-center justify-between lg:hidden mb-6">
              <p className="eyebrow">Refine</p>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>
            <FilterSection title="Sort">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="w-full bg-surface border border-border/15 px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
              >
                <option value="relevance">Relevance</option>
                <option value="newest">New arrivals</option>
                <option value="rating">Top rated</option>
                <option value="price-asc">Price — low to high</option>
                <option value="price-desc">Price — high to low</option>
              </select>
            </FilterSection>

            <FilterSection title="Maximum price">
              <input
                type="range"
                min={50}
                max={7000}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <p className="mt-2 text-sm text-muted-foreground">Up to {formatPrice(maxPrice)}</p>
            </FilterSection>

            <FilterSection title="Minimum rating">
              <div className="flex gap-2">
                {[0, 3, 4, 4.5].map((r) => (
                  <button
                    key={r}
                    onClick={() => setMinRating(r)}
                    className={`border px-3 py-2 text-xs transition-colors ${
                      minRating === r ? "border-primary text-primary" : "border-border/15 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {r === 0 ? "Any" : `${r}★+`}
                  </button>
                ))}
              </div>
            </FilterSection>

            <FilterSection title="Availability">
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
                In stock only
              </label>
            </FilterSection>

            <FilterSection title="House">
              <ul className="space-y-2">
                {BRANDS.map((b) => (
                  <li key={b}>
                    <label className="flex items-center gap-3 text-sm">
                      <input
                        type="checkbox"
                        checked={brands.includes(b)}
                        onChange={() => toggleBrand(b)}
                        className="h-4 w-4 accent-primary"
                      />
                      {b}
                    </label>
                  </li>
                ))}
              </ul>
            </FilterSection>
          </aside>

          <div>
            <div className="mb-6 flex items-center justify-between lg:hidden">
              <p className="text-sm text-muted-foreground">{filtered.length} pieces</p>
              <button
                onClick={() => setFiltersOpen(true)}
                className="inline-flex items-center gap-2 border border-border/15 px-4 py-2 text-[11px] uppercase tracking-[0.18em] hover:border-primary hover:text-primary"
              >
                <SlidersHorizontal className="h-4 w-4" strokeWidth={1.25} />
                Refine
              </button>
            </div>

            {filtered.length === 0 ? (
              <div className="border border-border/10 py-24 text-center">
                <p className="eyebrow-muted">Nothing to show</p>
                <h2 className="mt-3 font-display text-3xl font-light">No pieces match your refinement.</h2>
                <p className="mt-3 text-muted-foreground">Try widening your selection.</p>
                <Link to="/category/all" className="mt-8 inline-block border border-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                  View the full collection
                </Link>
              </div>
            ) : (
              <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
};

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <p className="eyebrow-muted mb-4">{title}</p>
      {children}
    </div>
  );
}

export default Category;
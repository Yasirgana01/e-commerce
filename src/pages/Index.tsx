import { Link } from "react-router-dom";
import { Truck, ShieldCheck, Sparkles } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductCard } from "@/components/site/ProductCard";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ImageWithFallback } from "@/components/site/ImageWithFallback";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";

const Index = () => {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 8);

  return (
    <SiteLayout>
      {/* Hero — full bleed */}
      <section className="relative -mt-16 md:-mt-20 h-[100svh] min-h-[640px] w-full overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2400&q=80"
          alt="A still composition of leather, brass, and glass"
          className="absolute inset-0 h-full w-full object-cover saturate-[0.85]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/20 to-background" />
        <div className="container-luxe relative z-10 flex h-full items-end pb-24 md:pb-32">
          <div className="max-w-2xl">
            <p className="eyebrow anim-fade-up">The 2026 Collection</p>
            <h1 className="anim-fade-up anim-fade-up-1 mt-5 font-display font-light leading-[1.02] text-foreground" style={{ fontSize: "clamp(48px, 7vw, 96px)" }}>
              Quiet Luxury,<br />
              <span className="text-primary italic">Crafted to Last.</span>
            </h1>
            <p className="anim-fade-up anim-fade-up-2 mt-6 max-w-md text-base text-muted-foreground md:text-lg">
              Leather hand-finished in Florence. Objects sculpted in Kyoto. Movements assembled in Geneva. A measured house, made for a long life.
            </p>
            <div className="anim-fade-up anim-fade-up-3 mt-10 flex flex-wrap gap-3">
              <Link
                to="/category/all"
                className="bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground transition-all duration-250 ease-luxe hover:bg-primary-hover hover:tracking-[0.22em]"
              >
                Discover the Collection
              </Link>
              <Link
                to="/about"
                className="border border-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary transition-colors duration-250 ease-luxe hover:bg-primary hover:text-primary-foreground"
              >
                The Maison
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-luxe py-24 md:py-32">
        <SectionHeader eyebrow="Houses" title="Four disciplines, one signature." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to={`/category/${c.slug}`}
              className="group block focus:outline-none"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <ImageWithFallback
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="h-full w-full object-cover saturate-[0.9] transition-all duration-600 ease-luxe group-hover:scale-[1.04] group-hover:saturate-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="eyebrow-muted">{c.tagline}</p>
                  <h3 className="mt-2 font-display text-2xl font-light"><span className="gold-underline">{c.name}</span></h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="container-luxe"><div className="hairline" /></div>

      {/* Featured products */}
      <section className="container-luxe py-24 md:py-32">
        <div className="flex items-end justify-between gap-6">
          <SectionHeader eyebrow="Selected for the season" title="Editor's Edit" />
          <Link to="/category/all" className="hidden text-[11px] uppercase tracking-[0.2em] text-primary hover:text-primary-hover md:inline">
            View all →
          </Link>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Editorial — The Edit */}
      <section className="container-luxe py-24 md:py-32" id="edit">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="aspect-[4/5] overflow-hidden bg-surface">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf5b?auto=format&fit=crop&w=1400&q=80"
              alt="Atelier still life"
              loading="lazy"
              className="h-full w-full object-cover saturate-[0.85]"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="eyebrow">The Edit · Volume IV</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-[1.05] md:text-6xl">
              Inside the Florentine atelier, where every Belmont begins.
            </h2>
            <p className="mt-6 text-base text-muted-foreground md:text-lg">
              Three artisans. One leather. A six-week passage from hide to finished bag — hand-stitched with linen thread waxed in beeswax, edges burnished by hand in champagne wax.
            </p>
            <div className="mt-10">
              <Link
                to="/about"
                className="border border-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary transition-colors duration-250 ease-luxe hover:bg-primary hover:text-primary-foreground"
              >
                Read the story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Promise strip */}
      <section className="bg-surface">
        <div className="container-luxe grid gap-10 py-16 md:grid-cols-3">
          {[
            { Icon: Truck, title: "Complimentary delivery", body: "On all orders above €250, worldwide." },
            { Icon: ShieldCheck, title: "Secure checkout", body: "End-to-end encrypted. Discreet packaging." },
            { Icon: Sparkles, title: "Lifetime care", body: "Repair and restoration, in-house and free." },
          ].map(({ Icon, title, body }) => (
            <div key={title} className="flex items-start gap-5">
              <Icon className="h-7 w-7 shrink-0 text-primary" strokeWidth={1.25} />
              <div>
                <p className="font-display text-xl font-light">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
};

export default Index;

import { SiteLayout } from "@/components/site/SiteLayout";
import { ImageWithFallback } from "@/components/site/ImageWithFallback";

const About = () => (
  <SiteLayout>
    <div className="container-luxe py-20 md:py-32">
      <p className="eyebrow">The Maison</p>
      <h1 className="mt-4 font-display text-5xl font-light leading-[1.05] md:text-7xl max-w-3xl">A measured house, made for a long life.</h1>
      <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <ImageWithFallback src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf5b?auto=format&fit=crop&w=1400&q=80" alt="Atelier" className="aspect-[4/5] w-full object-cover saturate-[0.85]" loading="lazy" />
        <div className="flex flex-col justify-center">
          <p className="text-base text-muted-foreground leading-relaxed md:text-lg">
            Maison Noir is an editorial house of leather, objects, fragrance, and horology — composed across four ateliers in Florence, Kyoto, Grasse, and Geneva. We choose makers, not factories. We choose materials that age, not finishes that fade.
          </p>
          <p className="mt-6 text-base text-muted-foreground leading-relaxed md:text-lg">
            Every piece carries a maker's mark and a lifetime promise of repair. Quietly, slowly, with intention.
          </p>
        </div>
      </div>
    </div>
  </SiteLayout>
);
export default About;

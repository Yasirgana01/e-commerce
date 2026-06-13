import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";

const ITEMS = [
  { q: "Where do you ship?", a: "We dispatch worldwide via insured express. Complimentary on orders above €250." },
  { q: "How long do orders take?", a: "Most pieces ship within 48 hours. Made-to-order pieces are noted on the product page." },
  { q: "Do you offer repair?", a: "Yes. Lifetime in-house repair on every leather piece. Contact care@maisonnoir.example to begin." },
  { q: "How do I care for my piece?", a: "Each delivery includes a care card. Avoid prolonged sun and water; condition leather twice yearly." },
  { q: "What is your return policy?", a: "30 days from delivery, in original condition. Fragrance must be unopened." },
];

const Faq = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SiteLayout>
      <div className="container-luxe py-20 md:py-32 max-w-3xl">
        <p className="eyebrow">Information</p>
        <h1 className="mt-4 font-display text-5xl font-light md:text-6xl">Frequently asked.</h1>
        <div className="mt-12 divide-y divide-border/10 border-y border-border/10">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between py-5 text-left">
                  <span className="font-display text-lg font-light">{item.q}</span>
                  <span className="text-primary">{isOpen ? <Minus className="h-4 w-4" strokeWidth={1.25} /> : <Plus className="h-4 w-4" strokeWidth={1.25} />}</span>
                </button>
                {isOpen && <p className="pb-6 text-sm text-muted-foreground leading-relaxed">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </SiteLayout>
  );
};
export default Faq;
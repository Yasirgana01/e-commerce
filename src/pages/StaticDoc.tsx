import { SiteLayout } from "@/components/site/SiteLayout";

type Props = { eyebrow: string; title: string; sections: { heading: string; body: string }[] };

export function StaticDoc({ eyebrow, title, sections }: Props) {
  return (
    <SiteLayout>
      <div className="container-luxe py-20 md:py-32 max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 font-display text-5xl font-light md:text-6xl">{title}</h1>
        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-2xl font-light text-primary">{s.heading}</h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}

export const ShippingReturns = () => (
  <StaticDoc eyebrow="Care" title="Shipping & Returns" sections={[
    { heading: "Delivery", body: "Insured express delivery worldwide. Complimentary on orders above €250. Most orders dispatched within 48 hours." },
    { heading: "Returns", body: "30 days from delivery, in original condition. Fragrance must be unopened. Return shipping is at the customer's expense unless the item is faulty." },
    { heading: "Repair", body: "Lifetime in-house repair on every leather and horology piece. Contact care@maisonnoir.example to begin." },
  ]} />
);

export const Privacy = () => (
  <StaticDoc eyebrow="Legal" title="Privacy" sections={[
    { heading: "Data we collect", body: "Order, account, and correspondence data necessary to provide our service. We do not sell personal data." },
    { heading: "Cookies", body: "Essential cookies for cart and session. Optional analytics cookies require your consent." },
    { heading: "Your rights", body: "Access, correction, and deletion. Write to privacy@maisonnoir.example." },
  ]} />
);

export const Terms = () => (
  <StaticDoc eyebrow="Legal" title="Terms" sections={[
    { heading: "Orders", body: "All orders are subject to acceptance and availability. Prices are in euro and include VAT where applicable." },
    { heading: "Liability", body: "Maison Noir's liability is limited to the value of the goods purchased." },
    { heading: "Governing law", body: "These terms are governed by the laws of France." },
  ]} />
);
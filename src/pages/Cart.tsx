import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ImageWithFallback } from "@/components/site/ImageWithFallback";
import { useCart } from "@/contexts/CartContext";
import { findProductById } from "@/data/products";
import { formatPrice } from "@/lib/format";

const Cart = () => {
  const { lines, updateQuantity, removeLine, totals, coupon, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState("");

  const onApply = (e: React.FormEvent) => {
    e.preventDefault();
    const r = applyCoupon(code);
    r.ok ? toast.success(r.message) : toast.error(r.message);
    setCode("");
  };

  return (
    <SiteLayout>
      <div className="container-luxe py-16 md:py-24">
        <p className="eyebrow">Your selection</p>
        <h1 className="mt-3 font-display text-5xl font-light md:text-6xl">The Bag</h1>

        {lines.length === 0 ? (
          <div className="mt-16 border border-border/10 bg-surface p-16 text-center">
            <h2 className="font-display text-3xl font-light">Your bag is empty.</h2>
            <p className="mt-3 text-muted-foreground">A measured selection awaits.</p>
            <Link to="/category/all" className="mt-8 inline-block bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary-hover transition-colors">
              Discover the collection
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_400px]">
            <ul className="divide-y divide-border/10 border-y border-border/10">
              {lines.map((l, idx) => {
                const p = findProductById(l.productId);
                if (!p) return null;
                return (
                  <li key={idx} className="flex gap-6 py-8">
                    <Link to={`/product/${p.slug}`} className="block h-32 w-28 flex-shrink-0 overflow-hidden bg-surface">
                      <ImageWithFallback src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="eyebrow-muted">{p.brand}</p>
                          <Link to={`/product/${p.slug}`} className="font-display text-xl font-light hover:text-primary">{p.name}</Link>
                          {(l.variant?.size || l.variant?.color) && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              {[l.variant?.color, l.variant?.size].filter(Boolean).join(" · ")}
                            </p>
                          )}
                        </div>
                        <button onClick={() => removeLine(idx)} aria-label={`Remove ${p.name}`} className="text-muted-foreground hover:text-destructive">
                          <X className="h-4 w-4" strokeWidth={1.25} />
                        </button>
                      </div>
                      <div className="mt-auto flex items-end justify-between">
                        <div className="inline-flex items-center border border-border/15">
                          <button onClick={() => updateQuantity(idx, l.quantity - 1)} aria-label="Decrease" className="grid h-10 w-10 place-items-center text-muted-foreground hover:text-primary"><Minus className="h-3 w-3" strokeWidth={1.25} /></button>
                          <span className="w-10 text-center text-sm">{l.quantity}</span>
                          <button onClick={() => updateQuantity(idx, l.quantity + 1)} aria-label="Increase" className="grid h-10 w-10 place-items-center text-muted-foreground hover:text-primary"><Plus className="h-3 w-3" strokeWidth={1.25} /></button>
                        </div>
                        <span className="text-sm">{formatPrice(p.price * l.quantity, p.currency)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <aside className="self-start border border-border/10 bg-surface p-8">
              <p className="eyebrow">Order Summary</p>
              <div className="mt-6 space-y-3 text-sm">
                <Row label="Subtotal" value={formatPrice(totals.subtotal)} />
                {totals.discount > 0 && <Row label={`Discount${coupon ? ` (${coupon.code})` : ""}`} value={`-${formatPrice(totals.discount)}`} accent />}
                <Row label="Estimated shipping" value={totals.shipping === 0 ? "Complimentary" : formatPrice(totals.shipping)} />
                <Row label="Estimated tax (20%)" value={formatPrice(totals.tax)} />
              </div>

              <form onSubmit={onApply} className="mt-6 flex border border-border/15">
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Promo code"
                  aria-label="Promo code"
                  className="flex-1 bg-transparent px-3 py-3 text-sm placeholder:text-muted-foreground focus:outline-none"
                />
                <button type="submit" className="bg-primary px-4 text-[11px] uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary-hover">Apply</button>
              </form>
              {coupon && (
                <button onClick={removeCoupon} className="mt-2 text-xs text-muted-foreground underline hover:text-foreground">Remove coupon</button>
              )}

              <div className="my-6 hairline" />
              <div className="flex items-baseline justify-between">
                <span className="eyebrow-muted">Total</span>
                <span className="font-display text-3xl text-primary">{formatPrice(totals.total)}</span>
              </div>
              <Link to="/checkout" className="mt-6 block w-full bg-primary py-4 text-center text-[11px] uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary-hover transition-colors">
                Proceed to Checkout
              </Link>
            </aside>
          </div>
        )}
      </div>
    </SiteLayout>
  );
};

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className={accent ? "text-primary" : ""}>{value}</span>
    </div>
  );
}

export default Cart;

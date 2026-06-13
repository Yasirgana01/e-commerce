import { Link } from "react-router-dom";
import { X, Minus, Plus } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/contexts/CartContext";
import { findProductById } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { ImageWithFallback } from "@/components/site/ImageWithFallback";

export function CartDrawer() {
  const { drawerOpen, closeDrawer, lines, updateQuantity, removeLine, totals } = useCart();

  // Esc to close + lock body scroll while open
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeDrawer();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [drawerOpen, closeDrawer]);

  return (
    <div
      aria-hidden={!drawerOpen}
      className={`fixed inset-0 z-[80] ${drawerOpen ? "" : "pointer-events-none"}`}
    >
      <div
        className={`absolute inset-0 bg-background/60 backdrop-blur-md transition-opacity duration-450 ease-luxe ${
          drawerOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={closeDrawer}
      />
      <aside
        role="dialog"
        aria-label="Shopping bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-border/10 bg-surface-elevated transition-transform duration-450 ease-luxe ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-border/10 px-6 py-5">
          <div>
            <p className="eyebrow-muted">Your Bag</p>
            <h2 className="font-display text-2xl font-light">{totals.itemCount} item{totals.itemCount === 1 ? "" : "s"}</h2>
          </div>
          <button
            onClick={closeDrawer}
            aria-label="Close bag"
            className="grid h-10 w-10 place-items-center text-muted-foreground transition-colors hover:text-primary"
          >
            <X className="h-5 w-5" strokeWidth={1.25} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-2xl font-light">Your bag is empty.</p>
              <p className="mt-2 text-sm text-muted-foreground">A measured selection awaits.</p>
              <Link
                to="/category/all"
                onClick={closeDrawer}
                className="mt-8 border border-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary transition-colors duration-250 ease-luxe hover:bg-primary hover:text-primary-foreground"
              >
                Discover the collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-border/10">
              {lines.map((line, idx) => {
                const p = findProductById(line.productId);
                if (!p) return null;
                return (
                  <li key={idx} className="flex gap-4 py-5">
                    <Link to={`/product/${p.slug}`} onClick={closeDrawer} className="block h-24 w-20 flex-shrink-0 overflow-hidden bg-surface">
                      <ImageWithFallback src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="eyebrow-muted">{p.brand}</p>
                          <Link to={`/product/${p.slug}`} onClick={closeDrawer} className="font-display text-base font-light hover:text-primary">
                            {p.name}
                          </Link>
                          {(line.variant?.size || line.variant?.color) && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              {[line.variant?.color, line.variant?.size].filter(Boolean).join(" · ")}
                            </p>
                          )}
                        </div>
                        <button
                          aria-label={`Remove ${p.name}`}
                          onClick={() => removeLine(idx)}
                          className="text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <X className="h-4 w-4" strokeWidth={1.25} />
                        </button>
                      </div>
                      <div className="mt-auto flex items-end justify-between pt-3">
                        <div className="inline-flex items-center border border-border/15">
                          <button
                            aria-label="Decrease quantity"
                            onClick={() => updateQuantity(idx, line.quantity - 1)}
                            className="grid h-8 w-8 place-items-center text-muted-foreground hover:text-primary"
                          >
                            <Minus className="h-3 w-3" strokeWidth={1.25} />
                          </button>
                          <span className="w-8 text-center text-sm">{line.quantity}</span>
                          <button
                            aria-label="Increase quantity"
                            onClick={() => updateQuantity(idx, line.quantity + 1)}
                            className="grid h-8 w-8 place-items-center text-muted-foreground hover:text-primary"
                          >
                            <Plus className="h-3 w-3" strokeWidth={1.25} />
                          </button>
                        </div>
                        <span className="text-sm">{formatPrice(p.price * line.quantity, p.currency)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <footer className="border-t border-border/10 px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatPrice(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-primary">
                  <span>Discount</span>
                  <span>-{formatPrice(totals.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>{totals.shipping === 0 ? "Complimentary" : formatPrice(totals.shipping)}</span>
              </div>
            </div>
            <div className="hairline" />
            <div className="flex items-baseline justify-between">
              <span className="eyebrow-muted">Total</span>
              <span className="font-display text-2xl text-primary">{formatPrice(totals.total)}</span>
            </div>
            <Link
              to="/checkout"
              onClick={closeDrawer}
              className="block w-full bg-primary py-4 text-center text-[11px] uppercase tracking-[0.2em] text-primary-foreground transition-colors duration-250 ease-luxe hover:bg-primary-hover"
            >
              Proceed to Checkout
            </Link>
            <Link
              to="/cart"
              onClick={closeDrawer}
              className="block w-full border border-border/15 py-4 text-center text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-250 ease-luxe hover:text-primary hover:border-primary"
            >
              View Bag
            </Link>
          </footer>
        )}
      </aside>
    </div>
  );
}

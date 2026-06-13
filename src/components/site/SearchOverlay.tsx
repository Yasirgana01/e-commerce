import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { ImageWithFallback } from "@/components/site/ImageWithFallback";

type Props = { open: boolean; onClose: () => void };

export function SearchOverlay({ open, onClose }: Props) {
  const [q, setQ] = useState("");
  const [debounced, setDebounced] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQ("");
      setDebounced("");
      return;
    }
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(q.trim().toLowerCase()), 180);
    return () => clearTimeout(t);
  }, [q]);

  const matches = useMemo(() => {
    if (!debounced) return [];
    return PRODUCTS.filter((p) =>
      [p.name, p.brand, p.category, ...p.tags].join(" ").toLowerCase().includes(debounced),
    ).slice(0, 5);
  }, [debounced]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] bg-background/95 backdrop-blur-md">
      <div className="container-luxe py-10">
        <div className="flex items-start justify-between">
          <p className="eyebrow-muted">Search</p>
          <button
            onClick={onClose}
            aria-label="Close search"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <X className="h-5 w-5" strokeWidth={1.25} />
          </button>
        </div>
        <div className="mt-10 border-b border-primary/40 pb-3">
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the maison…"
            aria-label="Search products"
            className="w-full bg-transparent font-display text-3xl font-light text-foreground placeholder:text-muted-foreground/60 focus:outline-none md:text-5xl"
          />
        </div>

        <div className="mt-10">
          {debounced && matches.length === 0 && (
            <p className="text-muted-foreground">No matches found.</p>
          )}
          <ul className="divide-y divide-border/10">
            {matches.map((p) => (
              <li key={p.id}>
                <Link
                  to={`/product/${p.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-5 py-4 transition-colors hover:bg-surface"
                >
                  <div className="h-16 w-14 flex-shrink-0 overflow-hidden bg-surface">
                    <ImageWithFallback src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="eyebrow-muted">{p.brand}</p>
                    <p className="font-display text-lg font-light">{p.name}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{formatPrice(p.price, p.currency)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ImageWithFallback } from "@/components/site/ImageWithFallback";
import { useAuth } from "@/contexts/AuthContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { findProductById } from "@/data/products";
import { formatPrice, formatDate } from "@/lib/format";

const TABS = [
  { id: "profile", label: "Profile" },
  { id: "orders", label: "Orders" },
  { id: "addresses", label: "Addresses" },
  { id: "wishlist", label: "Wishlist" },
] as const;

const Account = () => {
  const { user, logout } = useAuth();
  const { ids, toggle } = useWishlist();
  const [params, setParams] = useSearchParams();
  const tab = (params.get("tab") as typeof TABS[number]["id"]) ?? "profile";
  const [, setRender] = useState(0);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <SiteLayout>
      <div className="container-luxe py-16 md:py-24">
        <p className="eyebrow">Welcome back</p>
        <h1 className="mt-3 font-display text-5xl font-light">{user.name || "Your account"}</h1>

        <div className="mt-12 grid gap-12 lg:grid-cols-[220px_1fr]">
          <aside>
            <ul className="space-y-1">
              {TABS.map((t) => (
                <li key={t.id}>
                  <button
                    onClick={() => setParams({ tab: t.id })}
                    className={`flex w-full items-center justify-between border-l-2 py-2 pl-4 pr-2 text-left text-[12px] uppercase tracking-[0.18em] transition-colors ${
                      tab === t.id ? "border-l-primary text-primary" : "border-l-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t.label}
                  </button>
                </li>
              ))}
              <li className="pt-6">
                <button onClick={() => { logout(); toast("Signed out"); }} className="text-[12px] uppercase tracking-[0.18em] text-muted-foreground hover:text-destructive">
                  Sign out
                </button>
              </li>
            </ul>
          </aside>

          <div>
            {tab === "profile" && (
              <div className="border border-border/10 bg-surface p-8">
                <p className="eyebrow-muted">Name</p>
                <p className="mt-2 font-display text-2xl">{user.name}</p>
                <p className="eyebrow-muted mt-6">Email</p>
                <p className="mt-2 text-foreground">{user.email}</p>
              </div>
            )}

            {tab === "orders" && (
              user.orders.length === 0 ? <Empty title="No orders yet." cta="Discover the collection" to="/category/all" /> : (
                <ul className="divide-y divide-border/10 border-y border-border/10">
                  {user.orders.map((o) => (
                    <li key={o.id} className="py-6 flex items-center justify-between gap-6">
                      <div>
                        <p className="eyebrow-muted">Order {o.id}</p>
                        <p className="font-display text-lg">{formatDate(o.date)} · {o.items.length} item{o.items.length === 1 ? "" : "s"}</p>
                        <p className="text-xs text-muted-foreground mt-1">Status: {o.status}</p>
                      </div>
                      <span className="text-primary font-display text-xl">{formatPrice(o.total, o.currency)}</span>
                    </li>
                  ))}
                </ul>
              )
            )}

            {tab === "addresses" && (
              user.addresses.length === 0 ? <Empty title="No addresses saved." cta="Continue shopping" to="/category/all" /> : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {user.addresses.map((a, i) => (
                    <div key={i} className="border border-border/10 bg-surface p-6">
                      <p className="eyebrow-muted">{a.label}</p>
                      <p className="mt-2 text-sm">{a.name}<br />{a.line1}<br />{a.city}, {a.zip}<br />{a.country}</p>
                    </div>
                  ))}
                </div>
              )
            )}

            {tab === "wishlist" && (
              ids.length === 0 ? <Empty title="Your wishlist is empty." cta="Discover pieces" to="/category/all" /> : (
                <ul className="grid gap-6 sm:grid-cols-2">
                  {ids.map((id) => {
                    const p = findProductById(id);
                    if (!p) return null;
                    return (
                      <li key={id} className="flex gap-4 border border-border/10 bg-surface p-4">
                        <Link to={`/product/${p.slug}`} className="block h-24 w-20 flex-shrink-0 overflow-hidden bg-background">
                          <ImageWithFallback src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                        </Link>
                        <div className="flex-1">
                          <p className="eyebrow-muted">{p.brand}</p>
                          <Link to={`/product/${p.slug}`} className="font-display text-lg font-light hover:text-primary">{p.name}</Link>
                          <p className="mt-1 text-sm text-primary">{formatPrice(p.price, p.currency)}</p>
                          <button onClick={() => { toggle(id); setRender((n) => n + 1); }} className="mt-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground hover:text-destructive">Remove</button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )
            )}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
};

function Empty({ title, cta, to }: { title: string; cta: string; to: string }) {
  return (
    <div className="border border-border/10 bg-surface p-12 text-center">
      <h2 className="font-display text-2xl font-light">{title}</h2>
      <Link to={to} className="mt-6 inline-block bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary-hover">{cta}</Link>
    </div>
  );
}

export default Account;

import { Link, NavLink, useLocation } from "react-router-dom";
import { Heart, Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { CATEGORIES } from "@/data/categories";
import { SearchOverlay } from "./SearchOverlay";

const NAV = [
  { label: "Shop", to: "/category/all" },
  { label: "Leather", to: "/category/leather" },
  { label: "Objects", to: "/category/objects" },
  { label: "Fragrance", to: "/category/fragrance" },
  { label: "Horology", to: "/category/horology" },
  { label: "About", to: "/about" },
];

export function SiteHeader() {
  const { totals, openDrawer } = useCart();
  const { ids } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const transparent = location.pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-450 ease-luxe ${
          transparent
            ? "bg-transparent border-b border-transparent"
            : "bg-background/95 backdrop-blur border-b border-border/10"
        }`}
      >
        <div className="container-luxe flex h-16 items-center justify-between md:h-20">
          <div className="flex items-center gap-3 md:hidden">
            <button
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="text-foreground"
            >
              <Menu className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>

          <div className="flex flex-1 items-center md:flex-none">
            <Logo />
          </div>

          <nav aria-label="Primary" className="hidden flex-1 justify-center md:flex">
            <ul className="flex items-center gap-8">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `text-[11px] uppercase tracking-[0.18em] transition-colors duration-250 ease-luxe ${
                        isActive ? "text-primary" : "text-foreground hover:text-primary"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4 md:gap-5">
            <button aria-label="Search" onClick={() => setSearchOpen(true)} className="text-foreground hover:text-primary transition-colors">
              <Search className="h-5 w-5" strokeWidth={1.25} />
            </button>
            <Link aria-label="Account" to="/account" className="text-foreground hover:text-primary transition-colors">
              <User className="h-5 w-5" strokeWidth={1.25} />
            </Link>
            <Link aria-label={`Wishlist, ${ids.length} items`} to="/account?tab=wishlist" className="relative text-foreground hover:text-primary transition-colors">
              <Heart className="h-5 w-5" strokeWidth={1.25} />
              {ids.length > 0 && (
                <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center bg-primary px-1 text-[9px] font-medium text-primary-foreground">
                  {ids.length}
                </span>
              )}
            </Link>
            <button
              aria-label={`Open bag, ${totals.itemCount} items`}
              onClick={openDrawer}
              className="relative text-foreground hover:text-primary transition-colors"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.25} />
              {totals.itemCount > 0 && (
                <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center bg-primary px-1 text-[9px] font-medium text-primary-foreground">
                  {totals.itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-[70] md:hidden ${mobileOpen ? "" : "pointer-events-none"}`}
      >
        <div
          className={`absolute inset-0 bg-background/70 backdrop-blur-md transition-opacity duration-450 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute left-0 top-0 flex h-full w-[86%] max-w-sm flex-col border-r border-border/10 bg-surface-elevated transition-transform duration-450 ease-luxe ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-6 py-5">
            <Logo />
            <button aria-label="Close menu" onClick={() => setMobileOpen(false)}>
              <X className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>
          <div className="hairline mx-6" />
          <nav className="flex-1 overflow-y-auto px-6 py-6">
            <p className="eyebrow-muted">Maison</p>
            <ul className="mt-4 space-y-4">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="block font-display text-2xl font-light hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="eyebrow-muted mt-10">Account</p>
            <ul className="mt-4 space-y-4">
              <li><Link to="/login" className="block font-display text-xl font-light hover:text-primary">Sign in</Link></li>
              <li><Link to="/register" className="block font-display text-xl font-light hover:text-primary">Create account</Link></li>
              <li><Link to="/contact" className="block font-display text-xl font-light hover:text-primary">Contact</Link></li>
            </ul>
            <p className="eyebrow-muted mt-10">Categories</p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link to={`/category/${c.slug}`} className="hover:text-primary">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
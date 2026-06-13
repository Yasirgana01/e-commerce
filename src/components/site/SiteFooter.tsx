import { Link } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import { Logo } from "./Logo";

export function SiteFooter() {
  const [email, setEmail] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Subscribed. Welcome to the maison.");
    setEmail("");
  };

  return (
    <footer className="mt-32 bg-surface text-foreground">
      <div className="container-luxe py-20">
        <div className="hairline mb-12" />
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4 space-y-5">
            <p className="eyebrow">Newsletter</p>
            <h3 className="font-display text-3xl font-light leading-tight">
              The maison, in private correspondence.
            </h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Quiet dispatches on new pieces, ateliers, and editorial. No noise.
            </p>
            <form onSubmit={onSubmit} className="flex items-end gap-3 border-b border-border/15 pb-2 max-w-sm">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email address"
                className="flex-1 bg-transparent py-2 text-sm placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                className="text-[11px] uppercase tracking-[0.18em] text-primary hover:text-primary-hover"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 gap-10 md:grid-cols-4">
            <FooterCol title="The Maison" links={[
              ["About", "/about"],
              ["The Edit", "/about#edit"],
              ["Ateliers", "/about#ateliers"],
              ["Contact", "/contact"],
            ]} />
            <FooterCol title="Care" links={[
              ["Shipping", "/shipping-returns"],
              ["Returns", "/shipping-returns"],
              ["Repair", "/faq"],
              ["FAQ", "/faq"],
            ]} />
            <FooterCol title="Account" links={[
              ["Sign in", "/login"],
              ["Create account", "/register"],
              ["Orders", "/account"],
              ["Wishlist", "/account?tab=wishlist"],
            ]} />
            <FooterCol title="Legal" links={[
              ["Privacy", "/privacy"],
              ["Terms", "/terms"],
              ["Imprint", "/about"],
            ]} />
          </div>
        </div>

        <div className="mt-16 hairline" />
        <div className="mt-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <Logo />
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Maison Noir. Crafted in Paris. All rights reserved.
          </p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>Visa</span>
            <span>·</span>
            <span>Mastercard</span>
            <span>·</span>
            <span>Amex</span>
            <span>·</span>
            <span>Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="eyebrow-muted">{title}</p>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map(([label, to]) => (
          <li key={label}>
            <Link to={to} className="text-foreground/80 hover:text-primary transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
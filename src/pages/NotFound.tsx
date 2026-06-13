import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/site/SiteLayout";

const NotFound = () => (
  <SiteLayout>
    <div className="container-luxe py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-5xl font-light md:text-7xl">Lost in the archive.</h1>
      <p className="mt-6 text-muted-foreground">The page you sought is no longer on display.</p>
      <div className="mt-10 flex justify-center gap-3">
        <Link to="/" className="bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary-hover">Return home</Link>
        <Link to="/category/all" className="border border-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground">Browse the collection</Link>
      </div>
    </div>
  </SiteLayout>
);

export default NotFound;

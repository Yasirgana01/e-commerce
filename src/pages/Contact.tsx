import { useState } from "react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return toast.error("Please enter a valid email.");
    if (form.message.trim().length < 10) return toast.error("Message must be at least 10 characters.");
    toast.success("Message received. We will respond within two business days.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <SiteLayout>
      <div className="container-luxe py-20 md:py-32">
        <p className="eyebrow">Correspondence</p>
        <h1 className="mt-4 font-display text-5xl font-light md:text-6xl">Contact the Maison.</h1>
        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <div className="space-y-8 text-sm">
            <div><p className="eyebrow-muted">Atelier</p><p className="mt-2">12 rue de Sévigné, 75004 Paris</p></div>
            <div><p className="eyebrow-muted">Email</p><p className="mt-2">care@maisonnoir.example</p></div>
            <div><p className="eyebrow-muted">Hours</p><p className="mt-2">Mon–Fri · 10h–19h CET</p></div>
          </div>
          <form onSubmit={onSubmit} className="space-y-4">
            <input required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-border/15 bg-surface px-4 py-3 text-sm focus:border-primary focus:outline-none" />
            <input type="email" required placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-border/15 bg-surface px-4 py-3 text-sm focus:border-primary focus:outline-none" />
            <textarea required rows={6} placeholder="Your message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full border border-border/15 bg-surface px-4 py-3 text-sm focus:border-primary focus:outline-none resize-none" />
            <button className="bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary-hover transition-colors">Send</button>
          </form>
        </div>
      </div>
    </SiteLayout>
  );
};
export default Contact;
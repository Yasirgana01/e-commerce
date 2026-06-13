import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, Lock } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ImageWithFallback } from "@/components/site/ImageWithFallback";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { findProductById } from "@/data/products";
import { formatPrice } from "@/lib/format";

type Step = 1 | 2 | 3 | 4;

const Checkout = () => {
  const { lines, totals, clear } = useCart();
  const { user, addOrder } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(1);
  const [orderId, setOrderId] = useState("");

  const [shipping, setShipping] = useState({
    name: user?.name ?? "", email: user?.email ?? "", line1: "", city: "", zip: "", country: "France", phone: "",
  });
  const [payment, setPayment] = useState({ card: "", expiry: "", cvc: "", sameBilling: true });

  const shippingValid = Object.values(shipping).every((v) => v.trim().length > 0) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email);
  const paymentValid = /^[\d\s]{12,19}$/.test(payment.card) && /^\d{2}\/\d{2}$/.test(payment.expiry) && /^\d{3,4}$/.test(payment.cvc);

  const placeOrder = () => {
    const id = `MN-${Date.now().toString().slice(-8)}`;
    setOrderId(id);
    if (user) {
      addOrder({
        id, date: new Date().toISOString(), total: totals.total, currency: "EUR",
        items: lines.map((l) => { const p = findProductById(l.productId)!; return { productId: p.id, name: p.name, quantity: l.quantity, price: p.price }; }),
        shipping: { label: "Shipping", name: shipping.name, line1: shipping.line1, city: shipping.city, zip: shipping.zip, country: shipping.country },
        status: "Confirmed",
      });
    }
    clear();
    setStep(4);
    toast.success("Order placed");
  };

  if (lines.length === 0 && step !== 4) {
    return (
      <SiteLayout>
        <div className="container-luxe py-32 text-center">
          <h1 className="font-display text-4xl font-light">Your bag is empty.</h1>
          <Link to="/category/all" className="mt-8 inline-block bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary-hover">Discover the collection</Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div className="container-luxe py-12 md:py-20">
        <div className="mx-auto max-w-3xl">
          <Stepper step={step} />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
          <div>
            {step === 1 && (
              <Section title="Shipping">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" value={shipping.name} onChange={(v) => setShipping({ ...shipping, name: v })} />
                  <Field label="Email" type="email" value={shipping.email} onChange={(v) => setShipping({ ...shipping, email: v })} />
                  <Field label="Address" value={shipping.line1} onChange={(v) => setShipping({ ...shipping, line1: v })} className="sm:col-span-2" />
                  <Field label="City" value={shipping.city} onChange={(v) => setShipping({ ...shipping, city: v })} />
                  <Field label="ZIP / Postcode" value={shipping.zip} onChange={(v) => setShipping({ ...shipping, zip: v })} />
                  <Field label="Country" value={shipping.country} onChange={(v) => setShipping({ ...shipping, country: v })} />
                  <Field label="Phone" value={shipping.phone} onChange={(v) => setShipping({ ...shipping, phone: v })} />
                </div>
                <div className="mt-8 flex justify-end">
                  <button disabled={!shippingValid} onClick={() => setStep(2)} className="bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed">Continue to payment</button>
                </div>
              </Section>
            )}

            {step === 2 && (
              <Section title="Payment">
                <div className="mb-6 flex items-start gap-3 border border-primary/40 bg-primary/5 p-4 text-sm text-muted-foreground">
                  <Lock className="h-4 w-4 mt-0.5 text-primary" strokeWidth={1.25} />
                  <span><span className="text-primary">Demo mode.</span> No real payment is processed. Enter any test details to continue.</span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Card number" value={payment.card} onChange={(v) => setPayment({ ...payment, card: v })} className="sm:col-span-2" placeholder="4242 4242 4242 4242" />
                  <Field label="Expiry (MM/YY)" value={payment.expiry} onChange={(v) => setPayment({ ...payment, expiry: v })} placeholder="12/29" />
                  <Field label="CVC" value={payment.cvc} onChange={(v) => setPayment({ ...payment, cvc: v })} placeholder="123" />
                </div>
                <label className="mt-6 flex items-center gap-3 text-sm">
                  <input type="checkbox" checked={payment.sameBilling} onChange={(e) => setPayment({ ...payment, sameBilling: e.target.checked })} className="h-4 w-4 accent-primary" />
                  Billing address same as shipping
                </label>
                <div className="mt-8 flex justify-between">
                  <button onClick={() => setStep(1)} className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-primary">← Back</button>
                  <button disabled={!paymentValid} onClick={() => setStep(3)} className="bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed">Review order</button>
                </div>
              </Section>
            )}

            {step === 3 && (
              <Section title="Review">
                <div className="border border-border/10 bg-surface p-6">
                  <p className="eyebrow-muted">Shipping to</p>
                  <p className="mt-2 text-sm">{shipping.name}<br />{shipping.line1}<br />{shipping.city}, {shipping.zip}<br />{shipping.country}</p>
                </div>
                <div className="mt-6 border border-border/10 bg-surface p-6">
                  <p className="eyebrow-muted">Payment</p>
                  <p className="mt-2 text-sm">Card ending {payment.card.replace(/\s/g, "").slice(-4)}</p>
                </div>
                <div className="mt-8 flex justify-between">
                  <button onClick={() => setStep(2)} className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-primary">← Back</button>
                  <button onClick={placeOrder} className="bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary-hover">Place Order</button>
                </div>
              </Section>
            )}

            {step === 4 && (
              <div className="border border-border/10 bg-surface p-12 text-center">
                <Check className="mx-auto h-10 w-10 text-primary" strokeWidth={1.25} />
                <p className="eyebrow mt-4">Order confirmed</p>
                <h1 className="mt-3 font-display text-5xl font-light">Thank you.</h1>
                <p className="mt-4 text-muted-foreground">Order <span className="text-primary">{orderId}</span> has been received. A confirmation has been sent to your email.</p>
                <div className="mt-10 flex justify-center gap-3">
                  <button onClick={() => navigate("/category/all")} className="bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary-hover">Continue shopping</button>
                  {user && <button onClick={() => navigate("/account")} className="border border-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground">View order</button>}
                </div>
              </div>
            )}
          </div>

          {step !== 4 && (
            <aside className="self-start border border-border/10 bg-surface p-8">
              <p className="eyebrow">Order Summary</p>
              <ul className="mt-6 space-y-4">
                {lines.map((l, i) => {
                  const p = findProductById(l.productId);
                  if (!p) return null;
                  return (
                    <li key={i} className="flex gap-3 text-sm">
                      <div className="h-16 w-14 flex-shrink-0 overflow-hidden bg-background"><ImageWithFallback src={p.images[0]} alt={p.name} className="h-full w-full object-cover" /></div>
                      <div className="flex-1">
                        <p className="font-display text-base font-light leading-tight">{p.name}</p>
                        <p className="text-xs text-muted-foreground">Qty {l.quantity}</p>
                      </div>
                      <span className="text-xs">{formatPrice(p.price * l.quantity)}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="my-6 hairline" />
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(totals.subtotal)}</span></div>
                {totals.discount > 0 && <div className="flex justify-between text-primary"><span>Discount</span><span>-{formatPrice(totals.discount)}</span></div>}
                <div className="flex justify-between"><span>Shipping</span><span>{totals.shipping === 0 ? "Complimentary" : formatPrice(totals.shipping)}</span></div>
                <div className="flex justify-between"><span>Tax</span><span>{formatPrice(totals.tax)}</span></div>
              </div>
              <div className="my-6 hairline" />
              <div className="flex items-baseline justify-between">
                <span className="eyebrow-muted">Total</span>
                <span className="font-display text-2xl text-primary">{formatPrice(totals.total)}</span>
              </div>
            </aside>
          )}
        </div>
      </div>
    </SiteLayout>
  );
};

function Stepper({ step }: { step: Step }) {
  const items = ["Shipping", "Payment", "Review", "Confirm"];
  return (
    <ol className="flex items-center gap-3">
      {items.map((label, i) => {
        const n = (i + 1) as Step;
        const active = n <= step;
        return (
          <li key={label} className="flex flex-1 items-center gap-3">
            <span className={`grid h-7 w-7 place-items-center border text-[11px] ${active ? "border-primary text-primary" : "border-border/15 text-muted-foreground"}`}>{n}</span>
            <span className={`text-[11px] uppercase tracking-[0.18em] ${active ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
            {i < items.length - 1 && <span className={`flex-1 h-px ${active ? "bg-primary/40" : "bg-border/15"}`} />}
          </li>
        );
      })}
    </ol>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-3xl font-light">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Field({ label, value, onChange, type = "text", placeholder, className = "" }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="eyebrow-muted">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required
        className="mt-2 w-full border border-border/15 bg-surface px-4 py-3 text-sm focus:border-primary focus:outline-none"
      />
    </label>
  );
}

export default Checkout;

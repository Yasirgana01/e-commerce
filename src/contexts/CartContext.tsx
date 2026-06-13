import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { storage } from "@/lib/storage";
import { findProductById } from "@/data/products";

export type CartLine = {
  productId: string;
  variant?: { size?: string; color?: string };
  quantity: number;
};

export type Coupon = { code: string; type: "percent" | "fixed"; value: number };

const KNOWN_COUPONS: Coupon[] = [
  { code: "WELCOME10", type: "percent", value: 10 },
  { code: "MAISON50", type: "fixed", value: 50 },
];

const SHIPPING_THRESHOLD = 250;
const FLAT_SHIPPING = 18;
const TAX_RATE = 0.2;

type CartContextValue = {
  lines: CartLine[];
  coupon: Coupon | null;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addLine: (line: CartLine) => void;
  updateQuantity: (index: number, qty: number) => void;
  removeLine: (index: number) => void;
  clear: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  totals: {
    subtotal: number;
    discount: number;
    shipping: number;
    tax: number;
    total: number;
    itemCount: number;
  };
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => storage.get("cart", []));
  const [coupon, setCoupon] = useState<Coupon | null>(() => storage.get("coupon", null));
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => storage.set("cart", lines), [lines]);
  useEffect(() => storage.set("coupon", coupon), [coupon]);

  const addLine = useCallback((line: CartLine) => {
    setLines((prev) => {
      const idx = prev.findIndex(
        (l) =>
          l.productId === line.productId &&
          l.variant?.size === line.variant?.size &&
          l.variant?.color === line.variant?.color,
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + line.quantity };
        return next;
      }
      return [...prev, line];
    });
  }, []);

  const updateQuantity = useCallback((index: number, qty: number) => {
    setLines((prev) => {
      if (qty <= 0) return prev.filter((_, i) => i !== index);
      return prev.map((l, i) => (i === index ? { ...l, quantity: qty } : l));
    });
  }, []);

  const removeLine = useCallback((index: number) => {
    setLines((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clear = useCallback(() => {
    setLines([]);
    setCoupon(null);
  }, []);

  const applyCoupon = useCallback((code: string) => {
    const found = KNOWN_COUPONS.find((c) => c.code.toLowerCase() === code.trim().toLowerCase());
    if (!found) return { ok: false, message: "That code is not recognised." };
    setCoupon(found);
    return { ok: true, message: `Coupon ${found.code} applied.` };
  }, []);

  const removeCoupon = useCallback(() => setCoupon(null), []);

  const totals = useMemo(() => {
    const subtotal = lines.reduce((sum, l) => {
      const product = findProductById(l.productId);
      if (!product) return sum;
      return sum + product.price * l.quantity;
    }, 0);

    let discount = 0;
    if (coupon) {
      discount =
        coupon.type === "percent"
          ? Math.round((subtotal * coupon.value) / 100)
          : Math.min(coupon.value, subtotal);
    }
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping =
      lines.length === 0 ? 0 : afterDiscount >= SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
    const tax = Math.round(afterDiscount * TAX_RATE);
    const total = afterDiscount + shipping + tax;
    const itemCount = lines.reduce((s, l) => s + l.quantity, 0);
    return { subtotal, discount, shipping, tax, total, itemCount };
  }, [lines, coupon]);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      coupon,
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      addLine,
      updateQuantity,
      removeLine,
      clear,
      applyCoupon,
      removeCoupon,
      totals,
    }),
    [lines, coupon, drawerOpen, addLine, updateQuantity, removeLine, clear, applyCoupon, removeCoupon, totals],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
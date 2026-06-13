// Mock auth — persisted entirely in localStorage. Not for production use.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { storage } from "@/lib/storage";

export type Address = {
  label: string;
  name: string;
  line1: string;
  city: string;
  zip: string;
  country: string;
};

export type Order = {
  id: string;
  date: string; // ISO
  total: number;
  currency: string;
  items: { productId: string; name: string; quantity: number; price: number }[];
  shipping: Address;
  status: "Confirmed" | "Shipped" | "Delivered";
};

export type User = {
  email: string;
  name: string;
  addresses: Address[];
  orders: Order[];
};

type StoredUser = User & { passwordHash: string };

type AuthContextValue = {
  user: User | null;
  register: (input: { email: string; name: string; password: string }) => { ok: boolean; message: string };
  login: (input: { email: string; password: string }) => { ok: boolean; message: string };
  logout: () => void;
  addOrder: (order: Order) => void;
  addAddress: (address: Address) => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Trivial obfuscation. Mock only.
const hash = (s: string) => btoa(unescape(encodeURIComponent(s))).split("").reverse().join("");

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<StoredUser[]>(() => storage.get("users", []));
  const [sessionEmail, setSessionEmail] = useState<string | null>(() => storage.get("session", null));

  useEffect(() => storage.set("users", users), [users]);
  useEffect(() => storage.set("session", sessionEmail), [sessionEmail]);

  const stored = users.find((u) => u.email === sessionEmail) ?? null;
  const user: User | null = stored
    ? { email: stored.email, name: stored.name, addresses: stored.addresses, orders: stored.orders }
    : null;

  const register = useCallback<AuthContextValue["register"]>(
    ({ email, name, password }) => {
      const normalised = email.trim().toLowerCase();
      if (users.some((u) => u.email === normalised)) {
        return { ok: false, message: "An account already exists for this email." };
      }
      const next: StoredUser = {
        email: normalised,
        name: name.trim(),
        passwordHash: hash(password),
        addresses: [],
        orders: [],
      };
      setUsers((prev) => [...prev, next]);
      setSessionEmail(normalised);
      return { ok: true, message: "Welcome." };
    },
    [users],
  );

  const login = useCallback<AuthContextValue["login"]>(
    ({ email, password }) => {
      const normalised = email.trim().toLowerCase();
      const found = users.find((u) => u.email === normalised);
      if (!found || found.passwordHash !== hash(password)) {
        return { ok: false, message: "Email or password is incorrect." };
      }
      setSessionEmail(normalised);
      return { ok: true, message: "Signed in." };
    },
    [users],
  );

  const logout = useCallback(() => setSessionEmail(null), []);

  const addOrder = useCallback(
    (order: Order) => {
      if (!sessionEmail) return;
      setUsers((prev) =>
        prev.map((u) => (u.email === sessionEmail ? { ...u, orders: [order, ...u.orders] } : u)),
      );
    },
    [sessionEmail],
  );

  const addAddress = useCallback(
    (address: Address) => {
      if (!sessionEmail) return;
      setUsers((prev) =>
        prev.map((u) =>
          u.email === sessionEmail ? { ...u, addresses: [...u.addresses, address] } : u,
        ),
      );
    },
    [sessionEmail],
  );

  const value = useMemo<AuthContextValue>(
    () => ({ user, register, login, logout, addOrder, addAddress }),
    [user, register, login, logout, addOrder, addAddress],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
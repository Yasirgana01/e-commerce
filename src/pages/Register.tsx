import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useAuth } from "@/contexts/AuthContext";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) return toast.error("Password must be at least 6 characters.");
    const r = register({ email, name, password });
    if (r.ok) { toast.success(r.message); navigate("/account"); } else toast.error(r.message);
  };

  return (
    <SiteLayout>
      <div className="container-luxe py-24 md:py-32">
        <div className="mx-auto max-w-md border border-border/10 bg-surface p-10">
          <p className="eyebrow text-center">Account</p>
          <h1 className="mt-3 text-center font-display text-4xl font-light">Create account</h1>
          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <label className="block">
              <span className="eyebrow-muted">Full name</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full border border-border/15 bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none" />
            </label>
            <label className="block">
              <span className="eyebrow-muted">Email</span>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full border border-border/15 bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none" />
            </label>
            <label className="block">
              <span className="eyebrow-muted">Password</span>
              <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full border border-border/15 bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none" />
            </label>
            <button className="w-full bg-primary py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground hover:bg-primary-hover transition-colors">Create account</button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already a member? <Link to="/login" className="text-primary hover:text-primary-hover">Sign in</Link>
          </p>
        </div>
      </div>
    </SiteLayout>
  );
};

export default Register;
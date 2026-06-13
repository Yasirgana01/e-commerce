import { Link } from "react-router-dom";

type Props = { className?: string };

export function Logo({ className = "" }: Props) {
  return (
    <Link
      to="/"
      aria-label="Maison Noir, home"
      className={`font-display text-2xl tracking-[0.04em] text-foreground ${className}`}
    >
      <span className="font-light">MAISON</span>{" "}
      <span className="text-primary font-medium">NOIR</span>
    </Link>
  );
}
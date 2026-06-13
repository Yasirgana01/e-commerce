import { Link } from "react-router-dom";
import { Heart, Plus } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useWishlist } from "@/contexts/WishlistContext";
import { useCart } from "@/contexts/CartContext";
import { ImageWithFallback } from "@/components/site/ImageWithFallback";

type Props = { product: Product };

export function ProductCard({ product }: Props) {
  const { has, toggle } = useWishlist();
  const { addLine, openDrawer } = useCart();
  const wished = has(product.id);

  const onWish = (e: React.MouseEvent) => {
    e.preventDefault();
    const next = toggle(product.id);
    toast(next ? "Added to wishlist" : "Removed from wishlist");
  };

  const onQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addLine({
      productId: product.id,
      quantity: 1,
      variant: {
        size: product.sizes?.[0],
        color: product.colors?.[0]?.label,
      },
    });
    toast.success(`${product.name} added to bag`);
    openDrawer();
  };

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group block focus:outline-none"
      aria-label={`${product.name}, ${formatPrice(product.price, product.currency)}`}
    >
      <div className="relative aspect-square overflow-hidden bg-surface">
        <ImageWithFallback
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover saturate-[0.9] transition-all duration-600 ease-luxe group-hover:scale-[1.04] group-hover:saturate-100"
        />

        <button
          type="button"
          onClick={onWish}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center bg-background/40 text-foreground backdrop-blur-md transition-colors duration-250 ease-luxe hover:text-primary"
        >
          <Heart className={`h-4 w-4 ${wished ? "fill-primary text-primary" : ""}`} strokeWidth={1.25} />
        </button>

        <button
          type="button"
          onClick={onQuickAdd}
          className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 bg-background/70 px-4 py-3 text-[11px] tracking-[0.18em] uppercase text-foreground opacity-0 backdrop-blur-md transition-all duration-450 ease-luxe group-hover:opacity-100"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={1.25} />
          Quick Add
        </button>

        {product.compareAtPrice && (
          <span className="absolute left-3 top-3 bg-primary px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-primary-foreground">
            Edit
          </span>
        )}
      </div>

      <div className="mt-4 space-y-1.5">
        <p className="eyebrow-muted">{product.brand}</p>
        <h3 className="font-display text-lg font-light leading-tight">
          <span className="gold-underline">{product.name}</span>
        </h3>
        <div className="flex items-baseline gap-2 text-sm">
          <span className="text-foreground">{formatPrice(product.price, product.currency)}</span>
          {product.compareAtPrice && (
            <span className="text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice, product.currency)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

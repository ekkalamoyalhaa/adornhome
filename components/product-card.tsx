import Link from "next/link";
import Image from "next/image";

interface Product {
  id: string;
  name: string;
  slug?: string;
  price: number;
  comparePrice?: number | null;
  image?: string | null;
  category?: { name: string; slug: string } | null;
  isNew?: boolean;
  featured?: boolean;
  bestSeller?: boolean;
  // legacy data.ts fields
  originalPrice?: number;
  newArrival?: boolean;
}

interface ProductCardProps {
  product: Product;
  categoryLabel?: string;
}

export function ProductCard({ product, categoryLabel }: ProductCardProps) {
  const href = `/product/${product.slug ?? product.id}`;
  const label = categoryLabel ?? product.category?.name ?? "";
  const comparePrice = product.comparePrice ?? product.originalPrice;

  return (
    <Link href={href} className="group block">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-secondary">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-muted" />
        )}
        {(product.isNew || product.newArrival) && (
          <span className="absolute top-3 left-3 px-2 py-1 text-[9px] tracking-[0.2em] uppercase bg-foreground text-background">
            New
          </span>
        )}
        {product.bestSeller && !product.isNew && !product.newArrival && (
          <span className="absolute top-3 left-3 px-2 py-1 text-[9px] tracking-[0.2em] uppercase bg-accent text-accent-foreground">
            Best Seller
          </span>
        )}
        {comparePrice && (
          <span className="absolute top-3 right-3 px-2 py-1 text-[9px] tracking-[0.2em] uppercase bg-background text-foreground">
            Sale
          </span>
        )}
      </div>

      {/* Label — Adorn style: caps, thin rule, bold caps name */}
      <div className="mt-3">
        {label && (
          <p className="text-[9px] tracking-[0.22em] uppercase text-muted-foreground">
            {label}
          </p>
        )}
        <div className="border-t border-border mt-1.5 mb-1.5" />
        <h3 className="text-[11px] tracking-[0.15em] uppercase font-medium text-foreground group-hover:text-muted-foreground transition-colors leading-snug">
          {product.name}
        </h3>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-sm text-foreground">${product.price}</span>
          {comparePrice && (
            <span className="text-xs text-muted-foreground line-through">${comparePrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

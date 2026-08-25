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
      <div className="relative aspect-square overflow-hidden bg-surface-container-low">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-surface-container" />
        )}
        {(product.isNew || product.newArrival) && (
          <span className="absolute top-3 left-3 px-2 py-1 label-caps text-[9px] bg-foreground text-background">
            New
          </span>
        )}
        {product.bestSeller && !product.isNew && !product.newArrival && (
          <span className="absolute top-3 left-3 px-2 py-1 label-caps text-[9px] bg-accent text-accent-foreground">
            Best Seller
          </span>
        )}
        {comparePrice && (
          <span className="absolute top-3 right-3 px-2 py-1 label-caps text-[9px] bg-background text-foreground">
            Sale
          </span>
        )}
        {/* Quick add button */}
        <button className="absolute bottom-4 right-4 w-8 h-8 flex items-center justify-center border border-foreground/20 text-foreground hover:bg-foreground hover:text-background transition-colors duration-300 opacity-0 group-hover:opacity-100">
          +
        </button>
      </div>

      {/* Label — Volume Étude style */}
      <div className="mt-4">
        {label && (
          <p className="label-caps text-[10px] text-muted-foreground">
            {label}
          </p>
        )}
        <div className="thin-rule" />
        <h3 className="button-text text-[11px] text-foreground group-hover:text-muted-foreground transition-colors duration-300 leading-snug">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <span className="body-md text-foreground">${product.price}</span>
          {comparePrice && (
            <span className="text-[13px] text-muted-foreground line-through">${comparePrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

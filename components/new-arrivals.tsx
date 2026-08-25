import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data";
import { ProductCard } from "./product-card";

export function NewArrivals() {
  const newProducts = products.filter((p) => p.newArrival);

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
              Just In
            </span>
            <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-light text-foreground">
              New Arrivals
            </h2>
          </div>
          <Link
            href="/shop?filter=new"
            className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-foreground hover:text-muted-foreground transition-colors"
          >
            See All New
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

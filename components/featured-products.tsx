import Link from "next/link";
import { ProductCard } from "./product-card";
import prisma from "@/lib/prisma";

async function getFeaturedProducts() {
  try {
    return await prisma.product.findMany({
      where: { isActive: true, featured: true },
      include: { category: { select: { id: true, name: true, slug: true } } },
      orderBy: { createdAt: "desc" },
      take: 8,
    });
  } catch { return []; }
}

export async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  if (!products.length) return null;

  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground mb-2">Curated Selection</p>
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-foreground">Featured Pieces</h2>
          </div>
          <Link href="/shop" className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((p: { id: string; name: string; slug: string; price: number; comparePrice?: number | null; image?: string | null; category?: { name: string; slug: string } | null; isNew: boolean; bestSeller: boolean }) => (
            <ProductCard key={p.id} product={p} categoryLabel={p.category?.name} />
          ))}
        </div>
      </div>
    </section>
  );
}

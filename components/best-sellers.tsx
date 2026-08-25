import Link from "next/link";
import { ProductCard } from "./product-card";

import prisma from "@/lib/prisma";

async function getBestSellers() {
  try {
    return await prisma.product.findMany({
      where: { isActive: true, bestSeller: true },
      include: { category: { select: { id: true, name: true, slug: true } } },
      orderBy: { createdAt: "desc" },
      take: 8,
    });
  } catch { return []; }
}

export async function BestSellers() {
  const products = await getBestSellers();
  if (!products.length) return null;

  return (
    <section className="py-16 lg:py-24 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground mb-2">Most Loved</p>
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-foreground">Best Sellers</h2>
          </div>
          <Link href="/shop?filter=bestseller" className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors">
            View All →
          </Link>
        </div>

        {/* Horizontal scroll carousel */}
        <div className="flex gap-5 overflow-x-auto pb-4 -mx-4 px-4 lg:mx-0 lg:px-0 scrollbar-hide snap-x snap-mandatory">
          {products.map((p: { id: string; name: string; slug: string; price: number; comparePrice?: number | null; image?: string | null; category?: { name: string; slug: string } | null; isNew: boolean; bestSeller: boolean }) => (
            <div key={p.id} className="snap-start shrink-0 w-[220px] lg:w-[260px]">
              <ProductCard product={p} categoryLabel={p.category?.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

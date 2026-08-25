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
    <section className="py-24 lg:py-section bg-background overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="label-caps mb-3">Most Loved</p>
            <h2 className="headline-lg text-foreground">Best Sellers</h2>
          </div>
          <Link
            href="/shop?filter=bestseller"
            className="label-caps text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            View All &rarr;
          </Link>
        </div>

        {/* Horizontal scroll carousel */}
        <div className="flex gap-5 overflow-x-auto pb-4 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-hide snap-x snap-mandatory">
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

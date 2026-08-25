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
    <section className="py-24 lg:py-section bg-background">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="label-caps mb-3">Curated Selection</p>
            <h2 className="headline-lg text-foreground">Featured Pieces</h2>
          </div>
          <Link
            href="/shop"
            className="label-caps text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            View All &rarr;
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

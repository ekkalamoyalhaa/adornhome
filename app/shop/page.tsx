import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import Link from "next/link";
import prisma from "@/lib/prisma";

async function getProducts(category?: string, filter?: string) {
  try {
    const where = {
      isActive: true,
      ...(category ? { category: { slug: category } } : {}),
      ...(filter === "new" ? { isNew: true } : {}),
      ...(filter === "featured" ? { featured: true } : {}),
      ...(filter === "bestseller" ? { bestSeller: true } : {}),
    };
    const products = await prisma.product.findMany({
      where,
      include: { category: { select: { id: true, name: true, slug: true } } },
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return { products, total: products.length };
  } catch {
    return { products: [], total: 0 };
  }
}

async function getCategories() {
  try {
    return await prisma.category.findMany({ orderBy: { name: "asc" } });
  } catch {
    return [];
  }
}

interface ShopPageProps {
  searchParams: Promise<{ category?: string; filter?: string }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { category, filter } = await searchParams;
  const [{ products, total }, categories] = await Promise.all([
    getProducts(category, filter),
    getCategories(),
  ]);

  const filters = [
    { label: "All", href: "/shop" },
    { label: "New Arrivals", href: "/shop?filter=new" },
    { label: "Best Sellers", href: "/shop?filter=bestseller" },
    { label: "Featured", href: "/shop?filter=featured" },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <section className="py-16 lg:py-20 bg-secondary border-b border-border">
          <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
            <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-2">Browse</p>
            <h1 className="font-serif text-4xl lg:text-5xl font-light text-foreground">
              {category
                ? categories.find((c) => c.slug === category)?.name ?? "Collection"
                : "All Products"}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">{total} pieces</p>
          </div>
        </section>

        <section className="py-12 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="flex flex-col gap-4 mb-12 pb-8 border-b border-border sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {filters.map((f) => {
                  const isActive =
                    f.href === "/shop"
                      ? !filter && !category
                      : f.href === `/shop?filter=${filter}`;
                  return (
                    <Link
                      key={f.label}
                      href={f.href}
                      className={`text-[10px] tracking-[0.2em] uppercase transition-colors ${
                        isActive
                          ? "text-foreground border-b border-foreground pb-0.5"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {f.label}
                    </Link>
                  );
                })}
              </div>

              {categories.length > 0 && (
                <div className="flex flex-wrap items-center gap-3 sm:ml-auto">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Category:</span>
                  <div className="flex gap-3 flex-wrap">
                    <Link
                      href="/shop"
                      className={`text-[10px] tracking-[0.15em] uppercase transition-colors ${!category ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      All
                    </Link>
                    {categories.map((c) => (
                      <Link
                        key={c.id}
                        href={`/shop?category=${c.slug}`}
                        className={`text-[10px] tracking-[0.15em] uppercase transition-colors ${category === c.slug ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {products.length === 0 ? (
              <div className="text-center py-24">
                <p className="font-serif text-2xl font-light text-muted-foreground">No products found</p>
                <Link href="/shop" className="mt-4 inline-block text-[10px] tracking-[0.2em] uppercase text-foreground underline">
                  View all products
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} categoryLabel={p.category?.name} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
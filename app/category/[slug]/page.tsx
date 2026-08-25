import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import prisma from "@/lib/prisma";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

async function getCategory(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
    include: { _count: { select: { products: true } } },
  });
}

async function getCategoryProducts(categoryId: string) {
  return prisma.product.findMany({
    where: { categoryId, isActive: true },
    include: { category: { select: { id: true, name: true, slug: true } } },
    orderBy: { createdAt: "desc" },
  });
}

async function getAllCategories() {
  return prisma.category.findMany({ orderBy: { name: "asc" } });
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) return { title: "Not Found" };
  return {
    title: `${category.name} — Adorn Home`,
    description: category.description ?? `Shop ${category.name} at Adorn Home`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const [category, allCategories] = await Promise.all([
    getCategory(slug),
    getAllCategories(),
  ]);

  if (!category) notFound();

  const products = await getCategoryProducts(category.id);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">

        {/* Category hero */}
        <section className="relative h-[40vh] lg:h-[50vh] flex items-end pb-12">
          <div className="absolute inset-0 z-0">
            {category.image ? (
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 bg-secondary" />
            )}
            <div className="absolute inset-0 bg-foreground/30" />
          </div>
          <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8 w-full">
            <p className="text-[9px] tracking-[0.3em] uppercase text-white/60 mb-3">Collection</p>
            <h1 className="font-serif text-4xl lg:text-5xl font-light text-white">
              {category.name}
            </h1>
            {category.description && (
              <p className="mt-3 text-sm text-white/70 max-w-md">{category.description}</p>
            )}
          </div>
        </section>

        {/* Breadcrumb */}
        <div className="border-b border-border bg-secondary">
          <div className="mx-auto max-w-7xl px-4 lg:px-8 py-3 flex items-center gap-2 text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-foreground transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-foreground">{category.name}</span>
          </div>
        </div>

        <section className="py-12 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">

            {/* Other categories row */}
            {allCategories.length > 1 && (
              <div className="flex items-center gap-6 mb-10 pb-8 border-b border-border overflow-x-auto">
                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground shrink-0">
                  Collections:
                </span>
                <Link
                  href="/shop"
                  className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors shrink-0"
                >
                  All
                </Link>
                {allCategories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/category/${c.slug}`}
                    className={`text-[10px] tracking-[0.15em] uppercase transition-colors shrink-0 ${
                      c.slug === slug
                        ? "text-foreground border-b border-foreground pb-0.5"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Count */}
            <div className="flex items-center justify-between mb-8">
              <p className="text-sm text-muted-foreground">
                {products.length} {products.length === 1 ? "piece" : "pieces"}
              </p>
            </div>

            {/* Product grid */}
            {products.length === 0 ? (
              <div className="text-center py-24">
                <p className="font-serif text-2xl font-light text-muted-foreground">
                  No products in this collection yet
                </p>
                <Link
                  href="/shop"
                  className="mt-4 inline-block text-[10px] tracking-[0.2em] uppercase text-foreground underline"
                >
                  Browse all products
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
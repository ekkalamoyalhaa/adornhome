import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import prisma from "@/lib/prisma";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

async function getProduct(slug: string) {
  return prisma.product.findUnique({
    where: { slug, isActive: true },
    include: { category: { select: { id: true, name: true, slug: true } } },
  });
}

async function getRelated(categoryId: string, excludeId: string) {
  return prisma.product.findMany({
    where: { categoryId, isActive: true, id: { not: excludeId } },
    include: { category: { select: { id: true, name: true, slug: true } } },
    orderBy: { createdAt: "desc" },
    take: 4,
  });
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} — Adorn Home`,
    description: product.description ?? `${product.name} by Adorn Home`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const related = await getRelated(product.categoryId, product.id);
  const inStock = product.stock > 0;

  // FIXED: Safe image parser that handles null, "null" string, arrays, and invalid JSON
  const images: string[] = (() => {
    if (!product.images) {
      return product.image ? [product.image] : [];
    }
    try {
      const parsed = JSON.parse(product.images);
      if (Array.isArray(parsed)) return parsed;
      if (parsed === null) return product.image ? [product.image] : [];
      return [String(parsed)];
    } catch {
      return product.image ? [product.image] : [];
    }
  })();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="border-b border-border bg-secondary">
          <div className="mx-auto max-w-7xl px-4 lg:px-8 py-3 flex items-center gap-2 text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-foreground transition-colors">Shop</Link>
            {product.category && (
              <>
                <span>/</span>
                <Link
                  href={`/shop?category=${product.category.slug}`}
                  className="hover:text-foreground transition-colors"
                >
                  {product.category.name}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>

        {/* Product section */}
        <section className="py-12 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Images */}
              <div className="space-y-3">
                <div className="relative aspect-square overflow-hidden bg-secondary">
                  {images[0] ? (
                    <Image
                      src={images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      priority
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-muted">
                      <span className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground">No image</span>
                    </div>
                  )}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                      <span className="px-2 py-1 text-[9px] tracking-[0.2em] uppercase bg-foreground text-background">New</span>
                    )}
                    {product.bestSeller && !product.isNew && (
                      <span className="px-2 py-1 text-[9px] tracking-[0.2em] uppercase bg-accent text-accent-foreground">Best Seller</span>
                    )}
                    {product.comparePrice && (
                      <span className="px-2 py-1 text-[9px] tracking-[0.2em] uppercase bg-background text-foreground">Sale</span>
                    )}
                  </div>
                </div>
                {images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {images.slice(1).map((img, i) => (
                      <div key={i} className="relative aspect-square overflow-hidden bg-secondary">
                        <Image src={img} alt={`${product.name} ${i + 2}`} fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="flex flex-col">
                {product.category && (
                  <Link
                    href={`/shop?category=${product.category.slug}`}
                    className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground transition-colors mb-2"
                  >
                    {product.category.name}
                  </Link>
                )}
                <div className="border-t border-border mb-4" />
                <h1 className="font-serif text-3xl lg:text-4xl font-light text-foreground leading-tight mb-6">
                  {product.name}
                </h1>
                <div className="flex items-baseline gap-4 mb-8">
                  <span className="font-serif text-2xl text-foreground">${product.price.toFixed(2)}</span>
                  {product.comparePrice && (
                    <span className="text-base text-muted-foreground line-through">${product.comparePrice.toFixed(2)}</span>
                  )}
                  {product.comparePrice && (
                    <span className="text-sm text-accent">Save ${(product.comparePrice - product.price).toFixed(2)}</span>
                  )}
                </div>
                {product.description && (
                  <div className="mb-10">
                    <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
                  </div>
                )}
                <div className="flex items-center gap-2 mb-8">
                  <div className={`h-1.5 w-1.5 rounded-full ${inStock ? "bg-emerald-500" : "bg-red-400"}`} />
                  <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                    {inStock ? `In Stock — ${product.stock} available` : "Out of Stock"}
                  </span>
                </div>
                <div className="space-y-3 mb-10">
                  <button disabled={!inStock} className="w-full py-4 text-[10px] tracking-[0.25em] uppercase bg-foreground text-background hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity font-medium">
                    {inStock ? "Add to Cart" : "Out of Stock"}
                  </button>
                  <button className="w-full py-4 text-[10px] tracking-[0.25em] uppercase border border-border text-foreground hover:bg-secondary transition-colors">
                    Add to Wishlist
                  </button>
                </div>
                <div className="border-t border-border pt-8 space-y-4">
                  {[
                    { label: "Material", value: "Concrete" },
                    { label: "Made in", value: "Maldives" },
                    { label: "Handcrafted", value: "Yes — each piece is unique" },
                    { label: "Care", value: "Wipe with damp cloth. Avoid prolonged water exposure." },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-8">
                      <span className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground w-24 shrink-0 pt-0.5">{item.label}</span>
                      <span className="text-sm text-foreground">{item.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 border-t border-border pt-6">
                  <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
                    Free shipping on orders over $100 · Island-wide delivery across Maldives
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related products */}
        {related.length > 0 && (
          <section className="py-16 lg:py-24 bg-secondary border-t border-border">
            <div className="mx-auto max-w-7xl px-4 lg:px-8">
              <div className="flex items-end justify-between mb-10">
                <div>
                  <p className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground mb-2">From the same collection</p>
                  <h2 className="font-serif text-2xl lg:text-3xl font-light text-foreground">You May Also Like</h2>
                </div>
                {product.category && (
                  <Link href={`/shop?category=${product.category.slug}`} className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors">
                    View All →
                  </Link>
                )}
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} categoryLabel={p.category?.name} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
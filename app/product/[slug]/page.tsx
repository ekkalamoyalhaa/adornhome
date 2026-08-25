import { notFound } from "next/navigation";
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
    title: `${product.name} — The Oddative`,
    description: product.description ?? `${product.name} by The Oddative`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const related = await getRelated(product.categoryId, product.id);
  const inStock = product.stock > 0;

  const images: string[] = (() => {
    if (!product.images || product.images === "null") {
      return product.image && product.image !== "null" ? [product.image] : [];
    }
    try {
      const parsed = JSON.parse(product.images);
      if (typeof parsed === "string" && parsed.replace(/\\/g, "").replace(/"/g, "").trim() === "null") {
        return product.image && product.image !== "null" ? [product.image] : [];
      }
      if (Array.isArray(parsed)) {
        const valid = parsed.filter((s: unknown) => typeof s === "string" && s.length > 0 && s !== "null");
        return valid.length > 0 ? valid : product.image && product.image !== "null" ? [product.image] : [];
      }
      if (parsed === null) {
        return product.image && product.image !== "null" ? [product.image] : [];
      }
      const str = String(parsed);
      if (str === "null" || str.replace(/\\/g, "").replace(/"/g, "").trim() === "null") {
        return product.image && product.image !== "null" ? [product.image] : [];
      }
      return [str];
    } catch {
      return product.image && product.image !== "null" ? [product.image] : [];
    }
  })();

  // Read attributes from DB or fallback to defaults
  const defaultAttrs: Record<string, string> = {
    Material: "Concrete",
    "Made in": "Maldives",
    Handcrafted: "Yes — each piece is unique",
    Care: "Wipe with damp cloth. Avoid prolonged water exposure.",
  };
  const attrs = (product.attributes && typeof product.attributes === "object" && !Array.isArray(product.attributes))
    ? product.attributes as Record<string, string>
    : defaultAttrs;

  return (
    <>
      <Header />
      <div className="h-[72px]" />
      <main className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="border-b border-border bg-background">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-3 flex items-center gap-2 label-caps text-[10px] text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors duration-300">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-foreground transition-colors duration-300">Shop</Link>
            {product.category && (
              <>
                <span>/</span>
                <Link href={`/shop?category=${product.category.slug}`} className="hover:text-foreground transition-colors duration-300">
                  {product.category.name}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>

        {/* Product */}
        <section className="py-12 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Images */}
              <div className="space-y-3">
                <div className="relative aspect-square overflow-hidden bg-surface-container-low">
                  {images[0] ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={images[0]}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-surface-container">
                      <span className="label-caps text-muted-foreground">No image</span>
                    </div>
                  )}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                      <span className="px-2 py-1 label-caps text-[9px] bg-foreground text-background">New</span>
                    )}
                    {product.bestSeller && !product.isNew && (
                      <span className="px-2 py-1 label-caps text-[9px] bg-accent text-accent-foreground">Best Seller</span>
                    )}
                    {product.comparePrice && (
                      <span className="px-2 py-1 label-caps text-[9px] bg-background text-foreground">Sale</span>
                    )}
                  </div>
                </div>
                {images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {images.slice(1).map((img, i) => (
                      <div key={i} className="relative aspect-square overflow-hidden bg-surface-container-low">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img} alt={`${product.name} ${i + 2}`} className="absolute inset-0 w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="flex flex-col">
                {product.category && (
                  <Link href={`/shop?category=${product.category.slug}`} className="label-caps text-[10px] text-muted-foreground hover:text-foreground transition-colors duration-300 mb-2">
                    {product.category.name}
                  </Link>
                )}
                <div className="thin-rule mb-4" />
                <h1 className="headline-lg text-foreground leading-tight mb-6">{product.name}</h1>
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
                    <p className="body-md text-muted-foreground leading-relaxed">{product.description}</p>
                  </div>
                )}
                <div className="flex items-center gap-2 mb-8">
                  <div className={`h-1.5 w-1.5 rounded-full ${inStock ? "bg-emerald-500" : "bg-red-400"}`} />
                  <span className="label-caps text-[10px] text-muted-foreground">
                    {inStock ? `In Stock — ${product.stock} available` : "Out of Stock"}
                  </span>
                </div>
                <div className="space-y-3 mb-10">
                  <button disabled={!inStock} className="w-full py-4 button-text bg-foreground text-background hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity">
                    {inStock ? "Add to Cart" : "Out of Stock"}
                  </button>
                  <button className="w-full py-4 button-text border border-border text-foreground hover:bg-surface-container-low transition-colors duration-300">
                    Add to Wishlist
                  </button>
                </div>

                {/* Dynamic attributes from DB */}
                <div className="border-t border-border pt-8 space-y-4">
                  {Object.entries(attrs).map(([label, value]) => (
                    <div key={label} className="flex gap-8">
                      <span className="label-caps text-[10px] text-muted-foreground w-24 shrink-0 pt-0.5">{label}</span>
                      <span className="body-md text-foreground">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-t border-border pt-6">
                  <p className="label-caps text-[10px] text-muted-foreground">
                    Free shipping on orders over $100 · Island-wide delivery across Maldives
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="py-16 lg:py-24 bg-background border-t border-border">
            <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
              <div className="flex items-end justify-between mb-10">
                <div>
                  <p className="label-caps mb-3">From the same collection</p>
                  <h2 className="headline-lg text-foreground">You May Also Like</h2>
                </div>
                {product.category && (
                  <Link href={`/shop?category=${product.category.slug}`} className="label-caps text-muted-foreground hover:text-foreground transition-colors duration-300">
                    View All &rarr;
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
import Link from "next/link";
import Image from "next/image";

import prisma from "@/lib/prisma";

async function getCategories() {
  try {
    return await prisma.category.findMany({
      orderBy: { name: "asc" },
    });
  } catch { return []; }
}

export async function CategoryGrid() {
  const categories = await getCategories();

  if (!categories.length) return null;

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground mb-2">Explore</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-light text-foreground">Collections</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {categories.map((cat: { id: string; name: string; slug: string; image?: string | null; description?: string | null }) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary mb-3">
                {cat.image ? (
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-muted" />
                )}
              </div>
              <p className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground">{cat.name}</p>
              <div className="border-t border-border mt-1.5 mb-1.5" />
              <p className="text-[11px] tracking-[0.15em] uppercase font-medium text-foreground group-hover:text-muted-foreground transition-colors">
                {cat.description ?? `Shop ${cat.name}`}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

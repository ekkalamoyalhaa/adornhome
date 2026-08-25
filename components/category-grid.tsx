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
    <section className="py-24 lg:py-section bg-background">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="text-center mb-12">
          <p className="label-caps mb-3">Explore</p>
          <h2 className="headline-lg text-foreground">Collections</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {categories.map((cat: { id: string; name: string; slug: string; image?: string | null; description?: string | null }) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-container-low mb-3">
                {cat.image ? (
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-surface-container" />
                )}
              </div>
              <p className="label-caps text-[10px] text-muted-foreground">{cat.name}</p>
              <div className="thin-rule" />
              <p className="button-text text-[11px] text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                {cat.description ?? `Shop ${cat.name}`}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

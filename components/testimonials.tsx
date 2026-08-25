import Image from "next/image";

import prisma from "@/lib/prisma";

async function getTestimonials() {
  try {
    return await prisma.testimonial.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
  } catch { return []; }
}

// Fallback stars
function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`h-3.5 w-3.5 ${i < count ? "text-foreground" : "text-border"}`} viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export async function Testimonials() {
  const testimonials = await getTestimonials();

  if (!testimonials.length) return null;

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-2">Client Love</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-light text-foreground">
            Client Testimonials
          </h2>
          <div className="border-t border-border mt-6 max-w-xl mx-auto" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t: {
            id: string; name: string; location?: string | null;
            text: string; rating: number; image?: string | null;
          }) => (
            <div key={t.id} className="border border-border bg-card flex flex-col">
              {/* Photo */}
              {t.image ? (
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={t.image} alt={t.name} fill className="object-cover object-top" />
                </div>
              ) : (
                <div className="aspect-[4/3] bg-secondary flex items-center justify-center">
                  <span className="font-serif text-4xl text-muted-foreground/30">
                    {t.name.charAt(0)}
                  </span>
                </div>
              )}

              {/* Content */}
              <div className="p-7 flex-1 flex flex-col">
                <Stars count={t.rating} />
                <p className="text-sm text-foreground leading-relaxed flex-1">
                  &ldquo;{t.text}&rdquo;
                </p>
                <p className="mt-6 font-serif text-xl font-light text-foreground">
                  — {t.name}
                </p>
                {t.location && (
                  <p className="text-xs text-muted-foreground mt-0.5">{t.location}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PromoSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="relative min-h-[400px] lg:min-h-[500px] overflow-hidden">
          <Image
            src="/images/promo-lifestyle.jpg"
            alt="Cozy living room with handmade decor pieces"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-foreground/40" />
          <div className="absolute inset-0 flex items-center justify-center text-center p-8">
            <div className="max-w-xl">
              <span className="inline-block text-xs tracking-[0.3em] uppercase text-card/90 mb-4">
                Limited Time
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-card leading-tight">
                Spring Collection
              </h2>
              <p className="mt-4 text-card/90 leading-relaxed">
                Explore our newest arrivals designed to bring the warmth of spring into your home.
              </p>
              <Link
                href="/shop?collection=spring"
                className="mt-8 inline-flex items-center gap-2 px-8 py-4 bg-card text-card-foreground text-sm tracking-widest uppercase hover:bg-card/90 transition-colors"
              >
                Shop Spring
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

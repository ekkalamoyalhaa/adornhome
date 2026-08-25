import Image from "next/image";

export function IntentionSection() {
  return (
    <section className="relative py-28 lg:py-40 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/about-craftsman.jpg"
          alt="The Intention"
          fill
          className="object-cover"
        />
        {/* Diagonal grid overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 40px,
              rgba(0,0,0,0.15) 40px,
              rgba(0,0,0,0.15) 41px
            )`,
          }}
        />
        <div className="absolute inset-0 bg-background/55" />
      </div>

      {/* Text */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 lg:px-8 text-center">
        <p className="text-[9px] tracking-[0.35em] uppercase text-foreground/60 mb-4">
          The Intention
        </p>
        <div className="border-t border-foreground/20 mb-8 max-w-xs mx-auto" />
        <p className="font-serif text-xl lg:text-2xl font-light text-foreground leading-relaxed mb-8">
          our concrete products are thoughtfully crafted by our small team of
          artisans, with care and dedication woven into every detail.
        </p>
        <p className="text-sm lg:text-base text-foreground/75 leading-relaxed max-w-2xl mx-auto">
          From elegant trinkets and ocean themed pieces to charming vessels,
          our concrete creations combine traditional craftsmenship with
          contemporary design to bring warmth and character into your home.
        </p>
      </div>
    </section>
  );
}

import Image from "next/image";

export function AboutSection() {
  return (
    <>
      {/* Mission text block */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="mx-auto max-w-3xl px-6 lg:px-10 text-center">
          <p className="body-md font-light text-foreground/85 leading-relaxed">
            At The Oddative, we channel our passion for concrete craftsmanship into creations that embody
            contemporary elegance.
            <br className="hidden md:block" />
            Since our founding in 2023, our mission has been to introduce high-quality, modern home décor
            pieces to Maldivian homes.
          </p>
        </div>
      </section>

      {/* Two-column full-bleed product images */}
      <section className="hidden md:grid grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-[3/2]">
          <Image
            src="/images/about-craftsman.jpg"
            alt="Concrete vase with candlelight"
            fill
            className="object-cover saturate-[0.6]"
          />
        </div>
        <div className="relative aspect-[4/3] lg:aspect-[3/2]">
          <Image
            src="/images/category-trays.jpg"
            alt="Ginkgo leaf tray"
            fill
            className="object-cover saturate-[0.6]"
          />
        </div>
      </section>

      {/* Roots & Ethos */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-border">
            {[
              {
                image: "/images/category-dishes.jpg",
                label: "Roots",
                title: "To bring beauty with intention",
                body: "A space to feel, belong, be. Every object carries the weight of purpose.",
              },
              {
                image: "/images/category-decor.jpg",
                label: "Ethos",
                title: "Timeless, slow, grounded and personal living.",
                body: "Minimalist forms and earthy palettes ensuring slow creation with mindful craftsmanship. Every item is uniquely made to bring warmth, calm, and character into everyday spaces.",
              },
            ].map((item) => (
              <div key={item.label} className="border-b border-r border-border last:border-r-0">
                <div className="relative aspect-[4/3]">
                  <Image src={item.image} alt={item.label} fill className="object-cover saturate-[0.6]" />
                </div>
                <div className="p-8">
                  <p className="label-caps text-[10px] text-muted-foreground mb-3">{item.label}</p>
                  <p className="font-serif text-lg font-light text-foreground mb-2">{item.title}</p>
                  <p className="body-md text-muted-foreground leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
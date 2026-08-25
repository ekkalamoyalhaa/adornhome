import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { IntentionSection } from "@/components/intention-section";
import { Testimonials } from "@/components/testimonials";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">

        {/* Hero */}
        <section className="relative h-[55vh] flex items-end pb-14">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/hero-bg.jpg"
              alt="Adorn Home"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-foreground/40" />
          </div>
          <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8 w-full">
            <p className="text-[9px] tracking-[0.3em] uppercase text-white/60 mb-3">Our Story</p>
            <h1 className="font-serif text-5xl lg:text-6xl font-light text-white">About Adorn Home</h1>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-3xl px-4 lg:px-8 text-center">
            <p className="font-serif text-xl lg:text-2xl font-light text-foreground leading-relaxed">
              At Adorn Home, we channel our passion for concrete craftsmenship
              into creations that embody contemporary elegance.
            </p>
            <div className="border-t border-border mt-10 pt-10">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Since our founding in 2023, our mission has been to introduce
                high-quality, modern home décor pieces to Maldivian homes. Every
                piece is thoughtfully made by our small team of artisans, with care
                and dedication woven into every detail.
              </p>
            </div>
          </div>
        </section>

        {/* Two-column images */}
        <section className="grid grid-cols-2">
          <div className="relative aspect-square">
            <Image src="/images/about-craftsman.jpg" alt="Craftsmenship" fill className="object-cover" />
          </div>
          <div className="relative aspect-square">
            <Image src="/images/category-trays.jpg" alt="Products" fill className="object-cover" />
          </div>
        </section>

        {/* Roots & Ethos cards */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                {
                  label: "ROOTS",
                  heading: "Where it begins",
                  lines: [
                    '"Adorn"__ to bring beauty with intention',
                    '"Home"__ a space to feel, belong, be',
                  ],
                },
                {
                  label: "ETHOS",
                  heading: "How we create",
                  lines: [
                    "Timeless, slow, grounded and personal living.",
                    "Minimalist forms and earthy palettes ensuring slow creation with mindful craftsmenship. Every item is uniquely made to bring warmth, calm, and character into everyday spaces.",
                  ],
                },
              ].map((item) => (
                <div key={item.label} className="border-t border-border pt-8">
                  <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-4">{item.label}</p>
                  <h3 className="font-serif text-2xl font-light text-foreground mb-4">{item.heading}</h3>
                  {item.lines.map((line, i) => (
                    <p key={i} className="text-sm text-muted-foreground leading-relaxed mb-2">{line}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Numbers */}
        <section className="py-16 bg-secondary border-y border-border">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-3 gap-8 text-center">
              {[
                { value: "2023", label: "Founded" },
                { value: "100%", label: "Handmade" },
                { value: "MVR", label: "Local currency accepted" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-5xl font-light text-foreground">{stat.value}</p>
                  <p className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Intention section */}
        <IntentionSection />

        {/* Testimonials */}
        <Testimonials />

      </main>
      <Footer />
    </>
  );
}

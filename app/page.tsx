import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "The Otto Dish",
    price: "$95.00 AUD",
    image: "/products/otto-dish.jpg",
  },
  {
    name: "The Solane Tray",
    price: "$140.00 AUD",
    image: "/products/solane-tray.jpg",
  },
  {
    name: "The Rowan Tray",
    price: "$110.00 AUD",
    image: "/products/rowan-tray.jpg",
  },
  {
    name: "The Ellison Pedestal Stand",
    price: "$150.00 AUD",
    image: "/products/ellison-stand.jpg",
  },
];

export default function HomePage() {
  return (
    <main className="bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-[8px] border-b border-border/30">
        <div className="max-w-[1440px] mx-auto px-10 h-[72px] flex items-center justify-between relative">
          <nav className="flex items-center gap-8">
            {["SHOP", "STORY", "JOURNAL", "LEARN"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="font-sans text-[11px] font-medium tracking-[0.15em] uppercase text-foreground hover:opacity-60 transition"
              >
                {item}
              </Link>
            ))}
          </nav>

          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 font-serif text-[22px] tracking-wide text-foreground"
          >
            the oddative
          </Link>

          <div className="flex items-center gap-6">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="cursor-pointer text-foreground">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="cursor-pointer text-foreground">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="cursor-pointer text-foreground">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center">
        <Image
          src="/images/hero-volume-etude.jpg"
          alt="Volume Étude"
          fill
          className="object-cover saturate-[0.7] brightness-105"
          priority
        />
        <div className="relative z-10 text-center px-6 max-w-[800px]">
          <span className="label-caps text-foreground/80 mb-4 block">DISCOVER</span>
          <h1 className="font-serif text-[clamp(48px,8vw,88px)] leading-[1.05] tracking-[-0.02em] font-normal text-foreground">
            VOLUME ÉTUDE
          </h1>
          <p className="mt-6 text-[15px] font-light leading-[1.7] text-foreground/85 max-w-[520px] mx-auto">
            An exploration of volume as a quiet language of balance, where mass, proportion, and silhouette shape pieces that bring presence, balance, and a feeling of home into space.
          </p>
          <button className="mt-10 px-10 py-3.5 border border-foreground text-[11px] font-medium tracking-[0.15em] uppercase text-foreground hover:bg-secondary transition">
            SHOP NOW
          </button>
        </div>
      </section>

      {/* Products */}
      <section className="py-24 px-10 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.name} className="group cursor-pointer">
              <div className="relative aspect-square bg-[#f0ece4] mb-4 flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-b from-[#f5f3ee] to-[#ebe7e0]" />
                {/* Replace the div above with <Image src={product.image} fill className="object-cover" /> once you have assets */}
                <button className="absolute bottom-4 right-4 w-8 h-8 flex items-center justify-center border border-foreground/20 text-foreground hover:bg-foreground hover:text-primary-foreground transition">
                  +
                </button>
              </div>
              <div className="label-caps mb-2">NEW ARRIVAL</div>
              <h3 className="font-sans text-[15px] font-medium text-foreground">{product.name}</h3>
              <p className="mt-1 text-[13px] text-muted-foreground">{product.price}</p>
              <p className="label-caps mt-1">1 COLOR AVAILABLE</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature 1: For Slow Moments */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[600px]">
          <Image
            src="/images/slow-moments.jpg"
            alt="For Slow Moments"
            fill
            className="object-cover saturate-60 brightness-105"
          />
        </div>
        <div className="flex flex-col justify-center px-10 lg:px-20 py-20 lg:py-0 bg-background">
          <h2 className="font-serif text-[clamp(28px,3.5vw,42px)] leading-[1.2] font-normal text-foreground">
            FOR SLOW MOMENTS
          </h2>
          <p className="mt-6 text-[15px] font-light leading-[1.7] text-muted-foreground max-w-[400px]">
            Made for mornings, evenings, and everything in between. Discover dishes that settle into your space with ease, supporting the way you style, unwind, and live.
          </p>
          <button className="mt-10 self-start px-10 py-3.5 border border-foreground text-[11px] font-medium tracking-[0.15em] uppercase text-foreground hover:bg-secondary transition">
            DISCOVER DISHES
          </button>
        </div>
      </section>

      {/* Feature 2: An Artful Glow */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-10 lg:px-20 py-20 lg:py-0 bg-background order-2 lg:order-1">
          <h2 className="font-serif text-[clamp(28px,3.5vw,42px)] leading-[1.2] font-normal text-foreground">
            AN ARTFUL GLOW
          </h2>
          <p className="mt-6 text-[15px] font-light leading-[1.7] text-muted-foreground max-w-[400px]">
            Designed to elevate your space through its signature sculptural vessel, each piece is crafted and hand-poured locally, with five bespoke scents to gently uplift your senses.
          </p>
          <button className="mt-10 self-start px-10 py-3.5 border border-foreground text-[11px] font-medium tracking-[0.15em] uppercase text-foreground hover:bg-secondary transition">
            DISCOVER LUMI
          </button>
        </div>
        <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[600px] order-1 lg:order-2">
          <Image
            src="/images/artful-glow.jpg"
            alt="An Artful Glow"
            fill
            className="object-cover saturate-60 brightness-105"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2B1E18] text-white">
        <div className="max-w-[1440px] mx-auto px-10 pt-20 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-2">
              <div className="font-serif text-[52px] leading-none text-white">
                d<br />da.
              </div>
            </div>

            <div className="md:col-span-2 md:col-start-4">
              <h4 className="label-caps text-white/50 mb-6">Contact Us</h4>
              <div className="flex flex-col gap-2.5">
                {["FAQ", "Order Enquiries", "Shipping Information", "Return Policy", "Privacy Policy", "Data Sharing", "Terms & Conditions"].map((link) => (
                  <Link key={link} href="#" className="text-[12px] text-white/70 hover:text-white transition">
                    {link}
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <h4 className="label-caps text-white/50 mb-6">Our Story</h4>
              <div className="flex flex-col gap-2.5">
                {["Behind The Pour", "Sustainability", "Loyalty Program", "Stockists", "Wholesale"].map((link) => (
                  <Link key={link} href="#" className="text-[12px] text-white/70 hover:text-white transition">
                    {link}
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 md:col-start-10">
              <h4 className="label-caps text-white/50 mb-6">GET STUDIO NOTES</h4>
              <p className="text-[13px] leading-[1.6] text-white/70 mb-6">
                Join us for $10 off your first order, early access to new collections, curated styling inspiration, and members-only rewards.
              </p>
              <div className="flex flex-col gap-4">
                <input
                  type="email"
                  placeholder="E-mail"
                  className="w-full bg-transparent border-0 border-b border-white/30 pb-2 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-white transition"
                />
                <button className="self-start px-6 py-2.5 border border-white/60 text-[11px] font-medium tracking-[0.15em] uppercase text-white hover:bg-white/10 transition">
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-6 border-t border-white/10 flex items-center justify-between">
            <div className="flex gap-5 text-[11px] text-white/35 tracking-[0.1em]">
              {["f", "l", "p", "t"].map((icon) => (
                <span key={icon} className="cursor-pointer hover:text-white/70 transition">
                  {icon}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-white/35 tracking-wide">© 2024 — THE ODDATIVE</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
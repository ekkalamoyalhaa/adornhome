import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-[88vh] flex items-end pb-16 lg:pb-24">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Adorn Home concrete crafts"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/35" />
      </div>

      {/* Wordmark centered top */}
      <div className="absolute top-0 left-0 right-0 flex justify-center pt-16 z-10">
        <div className="text-center">
          <svg width="48" height="38" viewBox="0 0 28 22" fill="none" className="mx-auto mb-3 opacity-90">
            <path d="M14 1L27 11L14 21L1 11L14 1Z" stroke="white" strokeWidth="1.2" fill="none"/>
            <path d="M14 5L22 11L14 17L6 11L14 5Z" stroke="white" strokeWidth="0.8" fill="none"/>
          </svg>
          <p className="font-serif text-4xl md:text-5xl font-light tracking-[0.15em] text-white">
            adorn
          </p>
          <p className="text-[10px] tracking-[0.5em] uppercase text-white/70 mt-1">home</p>
        </div>
      </div>

      {/* Bottom content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row items-end justify-between gap-6">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-white/70 mb-3">
              Concrete Craftsmenship
            </p>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-white leading-tight max-w-lg">
              Explore the art of<br />Concrete Craftsmenship
            </h1>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/shop"
              className="px-7 py-3 bg-white text-foreground text-[10px] tracking-[0.25em] uppercase hover:bg-white/90 transition-colors"
            >
              Shop Collection
            </Link>
            <Link
              href="/about"
              className="px-7 py-3 border border-white text-white text-[10px] tracking-[0.25em] uppercase hover:bg-white/10 transition-colors"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

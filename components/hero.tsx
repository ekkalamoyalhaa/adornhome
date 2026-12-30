import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center pt-120 md:pt-120">
      <Image
        src="/images/hero.jpg"
        alt="Volume Étude"
        fill
        className="object-cover saturate-[0.7] brightness-105"
        priority
      />
      <div className="relative z-10 text-center px-4 max-w-[800px] text-white">
        <h1 className="display-lg">
          Explore the art of Concrete Craftsmanship
        </h1>
        <Link
          href="/shop"
          className="inline-block mt-10 px-10 py-3.5 border border-current button-text hover:bg-cream-canvas hover:text-foreground transition-colors duration-300"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}

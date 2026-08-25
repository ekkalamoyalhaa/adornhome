import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center">
      <Image
        src="/images/hero-volume-etude.jpg"
        alt="Volume Étude"
        fill
        className="object-cover saturate-[0.7] brightness-105"
        priority
      />
      <div className="relative z-10 text-center px-6 max-w-[800px]">
        <span className="label-caps text-foreground/80 mb-4 block">Discover</span>
        <h1 className="display-lg text-foreground">
          Volume Étude
        </h1>
        <p className="mt-6 body-md font-light text-foreground/85 max-w-[520px] mx-auto">
          An exploration of volume as a quiet language of balance, where mass, proportion, and silhouette shape pieces that bring presence, balance, and a feeling of home into space.
        </p>
        <Link
          href="/shop"
          className="inline-block mt-10 px-10 py-3.5 border border-foreground button-text text-foreground hover:bg-cream-canvas transition-colors duration-300"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
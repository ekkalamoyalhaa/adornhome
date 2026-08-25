import Image from "next/image";
import Link from "next/link";

interface FeatureSplitProps {
  image: string;
  imageAlt: string;
  label: string;
  title: string;
  body: string;
  cta: string;
  ctaHref: string;
  layout: "image-left" | "text-left";
}

export function FeatureSplit({ image, imageAlt, label, title, body, cta, ctaHref, layout }: FeatureSplitProps) {
  const imageSide = (
    <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[600px]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        className="object-cover saturate-[0.6] brightness-105"
      />
    </div>
  );

  const textSide = (
    <div className="flex flex-col justify-center px-10 lg:px-20 py-20 lg:py-0 bg-background">
      <span className="label-caps mb-4">{label}</span>
      <h2 className="headline-lg text-foreground">{title}</h2>
      <p className="mt-6 body-md font-light text-muted-foreground max-w-[400px]">
        {body}
      </p>
      <Link
        href={ctaHref}
        className="mt-10 self-start px-10 py-3.5 border border-foreground button-text text-foreground hover:bg-cream-canvas transition-colors duration-300"
      >
        {cta}
      </Link>
    </div>
  );

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2">
      {layout === "image-left" ? (
        <>{imageSide}{textSide}</>
      ) : (
        <>{textSide}{imageSide}</>
      )}
    </section>
  );
}
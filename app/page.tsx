import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { AboutSection } from "@/components/about-section";
import { FeaturedProducts } from "@/components/featured-products";
import { BestSellers } from "@/components/best-sellers";
import { CategoryGrid } from "@/components/category-grid";
import { IntentionSection } from "@/components/intention-section";
import { Testimonials } from "@/components/testimonials";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <CategoryGrid />
        <BestSellers />
        <IntentionSection />
        <Testimonials />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
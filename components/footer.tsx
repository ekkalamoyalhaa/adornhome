import Link from "next/link";
import { Instagram, Facebook } from "lucide-react";

const footerNav = {
  shop: [
    { name: "All Products", href: "/shop" },
    { name: "Ocean Inspired", href: "/category/ocean-inspired" },
    { name: "Vessels", href: "/category/vessels" },
    { name: "Trinkets", href: "/category/trinkets" },
    { name: "New Arrivals", href: "/shop?filter=new" },
    { name: "Best Sellers", href: "/shop?filter=bestseller" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "The Intention", href: "/about#intention" },
    { name: "Contact", href: "/contact" },
  ],
  support: [
    { name: "Shipping", href: "/shipping" },
    { name: "Returns", href: "/returns" },
    { name: "FAQ", href: "/faq" },
    { name: "Care Guide", href: "/care" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-5">
              <div className="flex flex-col items-start">
                <svg width="32" height="26" viewBox="0 0 28 22" fill="none" className="mb-2">
                  <path d="M14 1L27 11L14 21L1 11L14 1Z" stroke="currentColor" strokeWidth="1.2" fill="none"/>
                  <path d="M14 5L22 11L14 17L6 11L14 5Z" stroke="currentColor" strokeWidth="0.8" fill="none"/>
                </svg>
                <span className="font-serif text-xl font-light tracking-[0.12em] text-foreground">adorn</span>
                <span className="text-[8px] tracking-[0.45em] uppercase text-muted-foreground">home</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Handcrafted concrete pieces made with intention. Bringing warmth,
              calm and character into Maldivian homes since 2023.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Nav columns */}
          <div className="grid grid-cols-3 gap-8 lg:col-span-3">
            {(["shop", "company", "support"] as const).map((section) => (
              <div key={section}>
                <h3 className="text-[9px] tracking-[0.3em] uppercase text-foreground font-medium mb-5">
                  {section}
                </h3>
                <ul className="space-y-3">
                  {footerNav[section].map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>


        {/* Bottom */}
        <div className="mt-12 border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Adorn Home. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Crafted with intention in the Maldives.
          </p>
        </div>
      </div>
    </footer>
  );
}

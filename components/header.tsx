"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch(() => setCategories([]));
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream-canvas/90 backdrop-blur-[8px] border-b border-border/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between relative">
        {/* Desktop: Shop link on left */}
        <div className="hidden lg:flex items-center w-[120px]">
          <Link
            href="/shop"
            className="label-caps text-foreground hover:opacity-60 transition-opacity duration-300"
          >
            Shop
          </Link>
        </div>

        {/* Mobile: Logo on left */}
        <Link
          href="/"
          className="lg:hidden font-serif text-[22px] tracking-wide text-foreground"
        >
          the oddative
        </Link>

        {/* Desktop: Centered logo */}
        <Link
          href="/"
          className="hidden lg:block absolute left-1/2 -translate-x-1/2 font-serif text-[22px] tracking-wide text-foreground"
        >
          the oddative
        </Link>

        {/* Right: hamburger only */}
        <div className="flex items-center justify-end w-[120px]">
          <button
            className="hover:opacity-60 transition-opacity duration-300"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      {/* Slide-out drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-foreground/40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 w-full max-w-sm h-dvh bg-cream-canvas flex flex-col">
            <div className="flex items-center justify-between px-8 py-7 border-b border-border">
              <span className="font-serif text-xl text-foreground">the oddative</span>
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5 text-foreground" />
              </button>
            </div>
            <nav className="flex-1 px-8 py-10 space-y-1 overflow-y-auto">
              {/* Shop */}
              <Link
                href="/shop"
                onClick={() => setMenuOpen(false)}
                className="block label-caps text-foreground py-4 border-b border-border hover:opacity-60 transition-opacity duration-300"
              >
                Shop
              </Link>

              {/* Journal */}
              <Link
                href="/journal"
                onClick={() => setMenuOpen(false)}
                className="block label-caps text-foreground py-4 border-b border-border hover:opacity-60 transition-opacity duration-300"
              >
                Journal
              </Link>

              {/* Collections */}
              {categories.length > 0 && (
                <div className="pt-6">
                  <p className="label-caps text-[10px] text-muted-foreground mb-4">Collections</p>
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/shop?category=${cat.slug}`}
                      onClick={() => setMenuOpen(false)}
                      className="block label-caps text-foreground/70 py-3 border-b border-border hover:text-foreground transition-colors duration-300"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
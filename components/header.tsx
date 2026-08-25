"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Search, User, ShoppingBag } from "lucide-react";

const navigation = [
  { name: "Shop", href: "/shop" },
  { name: "Story", href: "/about" },
  { name: "Journal", href: "/journal" },
  { name: "Learn", href: "/learn" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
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
        <nav className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="label-caps text-foreground hover:opacity-60 transition-opacity duration-300"
            >
              {item.name}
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
          <button aria-label="Search" className="hover:opacity-60 transition-opacity duration-300">
            <Search className="w-[18px] h-[18px] stroke-[1.5] text-foreground" />
          </button>
          <button aria-label="Account" className="hidden sm:block hover:opacity-60 transition-opacity duration-300">
            <User className="w-[18px] h-[18px] stroke-[1.5] text-foreground" />
          </button>
          <button aria-label="Cart" className="hover:opacity-60 transition-opacity duration-300">
            <ShoppingBag className="w-[18px] h-[18px] stroke-[1.5] text-foreground" />
          </button>
          <button
            className="lg:hidden hover:opacity-60 transition-opacity duration-300"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-foreground/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 w-full max-w-sm h-dvh bg-cream-canvas flex flex-col">
            <div className="flex items-center justify-between px-8 py-7 border-b border-border">
              <span className="font-serif text-xl text-foreground">the oddative</span>
              <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5 text-foreground" />
              </button>
            </div>
            <nav className="flex-1 px-8 py-10 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block label-caps text-foreground/70 py-4 border-b border-border hover:text-foreground transition-colors duration-300"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
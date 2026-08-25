"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface SiteSettings {
  site_logo: string | null;
  logo_width: string;
  logo_height: string;
  header_height: string;
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({
    site_logo: null,
    logo_width: "140",
    logo_height: "40",
    header_height: "72",
  });

  const headerH = Number(settings.header_height) || 72;
  const logoW = Number(settings.logo_width) || 140;
  const logoH = Number(settings.logo_height) || 40;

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

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) =>
        setSettings({
          site_logo: data.site_logo ?? null,
          logo_width: data.logo_width ?? "140",
          logo_height: data.logo_height ?? "40",
          header_height: data.header_height ?? "72",
        })
      )
      .catch(() => {});
  }, []);

  const Logo = () => {
    if (settings.site_logo) {
      return (
        <div style={{ width: logoW, height: logoH }} className="relative">
          <Image
            src={settings.site_logo}
            alt="The Oddative"
            fill
            className="object-contain object-left"
            priority
          />
        </div>
      );
    }
    return (
      <span className="font-serif text-[22px] tracking-wide text-foreground">
        the oddative
      </span>
    );
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream-canvas/90 backdrop-blur-[8px] border-b border-border/30"
          : "bg-transparent"
      }`}
    >
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-10 flex items-center justify-between relative"
        style={{ height: headerH }}
      >
        <div className="hidden lg:flex items-center w-[120px]">
          <Link
            href="/shop"
            className="label-caps text-foreground hover:opacity-60 transition-opacity duration-300"
          >
            Shop
          </Link>
        </div>

        <Link href="/" className="lg:hidden">
          <Logo />
        </Link>

        <Link
          href="/"
          className="hidden lg:block absolute left-1/2 -translate-x-1/2"
        >
          <Logo />
        </Link>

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

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-foreground/40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 w-full max-w-sm h-dvh bg-cream-canvas flex flex-col">
            <div
              className="flex items-center justify-between px-8 border-b border-border"
              style={{ height: headerH }}
            >
              <Logo />
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5 text-foreground" />
              </button>
            </div>
            <nav className="flex-1 px-8 py-10 space-y-1 overflow-y-auto">
              <Link
                href="/shop"
                onClick={() => setMenuOpen(false)}
                className="block label-caps text-foreground py-4 border-b border-border hover:opacity-60 transition-opacity duration-300"
              >
                Shop
              </Link>
              <Link
                href="/journal"
                onClick={() => setMenuOpen(false)}
                className="block label-caps text-foreground py-4 border-b border-border hover:opacity-60 transition-opacity duration-300"
              >
                Journal
              </Link>
              {categories.length > 0 && (
                <div className="pt-6">
                  <p className="label-caps text-[10px] text-muted-foreground mb-4">
                    Collections
                  </p>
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
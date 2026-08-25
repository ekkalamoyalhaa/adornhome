"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Shop", href: "/shop" },
  { name: "Ocean Inspired", href: "/category/ocean-inspired" },
  { name: "Vessels", href: "/category/vessels" },
  { name: "Trinkets", href: "/category/trinkets" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border/60">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 lg:px-8">

        {/* Logo left */}
        <Link href="/" className="flex-shrink-0 flex items-center gap-3">
          <svg width="26" height="21" viewBox="0 0 28 22" fill="none">
            <path d="M14 1L27 11L14 21L1 11L14 1Z" stroke="currentColor" strokeWidth="1.2" fill="none"/>
            <path d="M14 5L22 11L14 17L6 11L14 5Z" stroke="currentColor" strokeWidth="0.8" fill="none"/>
          </svg>
          <div>
            <div className="font-serif text-xl font-light tracking-[0.12em] text-foreground leading-none">adorn</div>
            <div className="text-[7px] tracking-[0.45em] uppercase text-muted-foreground mt-0.5">home</div>
          </div>
        </Link>

        {/* Desktop nav — center */}
        <div className="hidden lg:flex lg:items-center lg:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Hamburger right — all screens */}
        <button
          type="button"
          className="p-2 text-foreground hover:text-muted-foreground transition-colors"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </nav>

      {/* Sidebar overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-foreground/40"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Sidebar panel — warm parchment */}
          <div
          className="fixed top-0 right-0 w-full max-w-sm flex flex-col"
          style={{ backgroundColor: "#EDE8E0", height: "100dvh" }}
          >
            {/* Sidebar header */}
            <div className="flex items-center justify-between px-8 py-7 border-b border-[#D6CFC4]">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3"
              >
                <svg width="22" height="18" viewBox="0 0 28 22" fill="none">
                  <path d="M14 1L27 11L14 21L1 11L14 1Z" stroke="#2A2826" strokeWidth="1.2" fill="none"/>
                  <path d="M14 5L22 11L14 17L6 11L14 5Z" stroke="#2A2826" strokeWidth="0.8" fill="none"/>
                </svg>
                <div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontWeight: 300, letterSpacing: "0.12em", color: "#2A2826", lineHeight: 1 }}>
                    adorn
                  </div>
                  <div style={{ fontSize: "7px", letterSpacing: "0.45em", textTransform: "uppercase", color: "#7A7268", marginTop: "2px" }}>
                    home
                  </div>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" style={{ color: "#cf863c" }} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 px-8 py-10 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    display: "block",
                    fontSize: "11px",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "#cfb398",
                    padding: "14px 0",
                    borderBottom: "1px solid #D6CFC4",
                  }}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Bottom tagline */}
            <div className="px-8 py-8 border-t border-[#D6CFC4]">
              <p style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#7A7268", textTransform: "uppercase" }}>
                Crafted with intention
              </p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 300, color: "#2A2826", marginTop: "4px" }}>
                Adorn Home
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
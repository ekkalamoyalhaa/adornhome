"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, Package, Tag, ShoppingBag,
  Users, LogOut, ExternalLink, ChevronRight, Star, Settings
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: Tag },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Customers", href: "/admin/customers", icon: Users },
  { label: "Testimonials", href: "/admin/testimonials", icon: Star },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/login", { method: "DELETE" });
    router.push("/admin/login");
  }

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card flex flex-col min-h-screen sticky top-0 h-screen">
      {/* Brand */}
      <div className="px-6 py-8 border-b border-border">
        <Link href="/" className="block">
          <div className="flex items-center gap-3">
            <svg width="24" height="20" viewBox="0 0 28 22" fill="none">
              <path d="M14 1L27 11L14 21L1 11L14 1Z" stroke="currentColor" strokeWidth="1.2" fill="none"/>
              <path d="M14 5L22 11L14 17L6 11L14 5Z" stroke="currentColor" strokeWidth="0.8" fill="none"/>
            </svg>
            <div>
              <p className="font-serif text-lg font-light tracking-[0.1em] text-foreground leading-none">adorn</p>
              <p className="text-[8px] tracking-[0.4em] uppercase text-muted-foreground">home · admin</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-6 space-y-0.5">
        {nav.map(({ label, href, icon: Icon }) => {
          const active =
            href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 text-sm transition-all",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="tracking-wide">{label}</span>
              {active && <ChevronRight className="h-3 w-3 ml-auto opacity-60" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-border space-y-0.5">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
        >
          <ExternalLink className="h-4 w-4" />
          <span className="tracking-wide">View Store</span>
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-all"
        >
          <LogOut className="h-4 w-4" />
          <span className="tracking-wide">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
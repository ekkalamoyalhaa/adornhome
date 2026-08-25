"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setError(data.error ?? "Login failed"); return; }
    router.push("/admin");
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left — brand panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary flex-col justify-between p-12">
        <div>
          <p className="font-serif text-3xl font-light text-primary-foreground tracking-wide">
            The Oddative
          </p>
          <p className="text-[10px] tracking-widest uppercase text-primary-foreground/50 mt-1">
            Store Admin
          </p>
        </div>
        <div>
          <p className="font-serif text-5xl font-light text-primary-foreground/20 leading-tight">
            Crafted with<br />intention.
          </p>
        </div>
        <p className="text-xs text-primary-foreground/30 tracking-wide">
          Manage your store, products and orders
        </p>
      </div>

      {/* Right — login form */}
      <div className="flex-1 flex items-center justify-center px-8">
        <div className="w-full max-w-sm">
          <div className="mb-10 lg:hidden">
            <p className="font-serif text-2xl font-light text-foreground">The Oddative</p>
            <p className="text-[10px] tracking-widest uppercase text-muted-foreground mt-0.5">Store Admin</p>
          </div>

          <h2 className="font-serif text-3xl font-light text-foreground mb-2">Welcome back</h2>
          <p className="text-sm text-muted-foreground mb-8 tracking-wide">Sign in to your dashboard</p>

          <div className="space-y-5">
            <div className="space-y-1.5">
              <label className="block text-[10px] tracking-widest uppercase text-muted-foreground">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring rounded-sm"
                placeholder="admin@example.com"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[10px] tracking-widest uppercase text-muted-foreground">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="w-full border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring rounded-sm"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="text-sm text-destructive bg-destructive/5 rounded-sm px-3 py-2.5 border border-destructive/20">
                {error}
              </p>
            )}

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-primary text-primary-foreground py-2.5 text-sm tracking-wide font-medium hover:opacity-90 disabled:opacity-50 transition-opacity rounded-sm"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

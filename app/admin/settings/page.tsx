"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PageHeader, Button, Input } from "@/components/admin/ui";
import { Plus } from "lucide-react";

interface SettingsMap {
  site_logo?: string;
  logo_width?: string;
  logo_height?: string;
  header_height?: string;
}

export default function SettingsPage() {
  const [logo, setLogo] = useState<string>("");
  const [logoWidth, setLogoWidth] = useState<string>("140");
  const [logoHeight, setLogoHeight] = useState<string>("40");
  const [headerHeight, setHeaderHeight] = useState<string>("72");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data: SettingsMap) => {
        setLogo(data.site_logo ?? "");
        setLogoWidth(data.logo_width ?? "140");
        setLogoHeight(data.logo_height ?? "40");
        setHeaderHeight(data.header_height ?? "72");
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: form });
    if (res.ok) {
      const { url } = await res.json();
      setLogo(url);
    }
  }

  async function saveSetting(key: string, value: string) {
    await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
  }

  async function handleSave() {
    setSaving(true);
    await Promise.all([
      saveSetting("site_logo", logo),
      saveSetting("logo_width", logoWidth),
      saveSetting("logo_height", logoHeight),
      saveSetting("header_height", headerHeight),
    ]);
    setSaving(false);
  }

  return (
    <div className="px-8 py-10 max-w-xl">
      <PageHeader title="Settings" subtitle="Site-wide configuration" />

      {loading ? (
        <div className="mt-8 text-sm text-muted-foreground">Loading…</div>
      ) : (
        <div className="mt-8 space-y-6">
          {/* Logo Upload */}
          <div className="space-y-3">
            <label className="text-[10px] tracking-widest uppercase text-muted-foreground">
              Site Logo
            </label>

            {logo ? (
              <div
                className="relative bg-secondary overflow-hidden"
                style={{ width: Number(logoWidth) || 140, height: Number(logoHeight) || 40 }}
              >
                <Image
                  src={logo}
                  alt="Site logo"
                  fill
                  className="object-contain object-left"
                />
              </div>
            ) : (
              <div className="h-16 w-40 bg-secondary flex items-center justify-center text-xs text-muted-foreground">
                No logo set
              </div>
            )}

            <div className="flex items-center gap-3">
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 text-[10px] tracking-widest uppercase bg-secondary hover:bg-secondary/80 transition-colors border border-border rounded-sm">
                <Plus className="h-4 w-4" />
                {logo ? "Change Logo" : "Upload Logo"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleUpload}
                />
              </label>
              {logo && (
                <button
                  onClick={() => setLogo("")}
                  className="text-xs text-destructive hover:underline"
                >
                  Remove
                </button>
              )}
            </div>
          </div>

          {/* Dimensions */}
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-[10px] tracking-widest uppercase text-muted-foreground">
                Logo Width (px)
              </label>
              <Input
                type="number"
                value={logoWidth}
                onChange={(e) => setLogoWidth(e.target.value)}
                min={20}
                max={400}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] tracking-widest uppercase text-muted-foreground">
                Logo Height (px)
              </label>
              <Input
                type="number"
                value={logoHeight}
                onChange={(e) => setLogoHeight(e.target.value)}
                min={20}
                max={200}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] tracking-widest uppercase text-muted-foreground">
                Header Height (px)
              </label>
              <Input
                type="number"
                value={headerHeight}
                onChange={(e) => setHeaderHeight(e.target.value)}
                min={40}
                max={120}
              />
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            Recommended: PNG with transparent background. Changes apply immediately after save.
          </p>

          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Saving…" : "Save Settings"}
          </Button>
        </div>
      )}
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PageHeader, Button } from "@/components/admin/ui";
import { Plus } from "lucide-react";

export default function SettingsPage() {
  const [logo, setLogo] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/settings?key=site_logo")
      .then((r) => r.json())
      .then((data) => {
        setLogo(data.value ?? "");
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

  async function handleSave() {
    setSaving(true);
    await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "site_logo", value: logo }),
    });
    setSaving(false);
  }

  if (loading) return <div className="px-8 py-10 text-sm text-muted-foreground">Loading…</div>;

  return (
    <div className="px-8 py-10 max-w-xl">
      <PageHeader title="Settings" subtitle="Site-wide configuration" />

      <div className="mt-8 space-y-6">
        <div className="space-y-3">
          <label className="text-[10px] tracking-widest uppercase text-muted-foreground">
            Site Logo
          </label>

          {logo ? (
            <div className="relative h-16 w-auto max-w-[200px]">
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
          <p className="text-xs text-muted-foreground">
            Recommended: PNG with transparent background, ~200×60px.
          </p>
        </div>

        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Saving…" : "Save Settings"}
        </Button>
      </div>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  PageHeader, Table, Th, Td, Tr, StatusBadge, Button,
  Modal, Input, Textarea, Select, Toggle, SearchBar, Empty
} from "@/components/admin/ui";
import { Plus, Pencil, Trash2 } from "lucide-react";

interface Category { id: string; name: string; slug: string; }

interface Product {
  id: string; name: string; slug: string; description?: string;
  price: number; comparePrice?: number; image?: string;
  stock: number; isNew: boolean; featured: boolean;
  bestSeller: boolean; isActive: boolean;
  categoryId: string; category?: { name: string };
  attributes?: Record<string, string> | null;
}

const defaultAttributes: Record<string, string> = {
  Material: "Concrete",
  "Made in": "Maldives",
  Handcrafted: "Yes — each piece is unique",
  Care: "Wipe with damp cloth. Avoid prolonged water exposure.",
};

const empty = (): Partial<Product> => ({
  name: "", slug: "", description: "", price: 0, comparePrice: undefined,
  image: "", stock: 0, isNew: false, featured: false,
  bestSeller: false, isActive: true, categoryId: "",
  attributes: { ...defaultAttributes },
});

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"create" | "edit" | null>(null);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState<Partial<Product>>(empty());
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const [pr, cr] = await Promise.all([
      fetch("/api/products?limit=100"),
      fetch("/api/categories"),
    ]);
    const pd = await pr.json();
    const cd = await cr.json();
    setProducts(pd.products ?? []);
    setCategories(cd ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function openCreate() { setForm(empty()); setEditing(null); setModal("create"); }
  function openEdit(p: Product) {
    setForm({
      ...p,
      attributes: p.attributes && typeof p.attributes === "object"
        ? p.attributes
        : { ...defaultAttributes },
    });
    setEditing(p);
    setModal("edit");
  }
  function field(key: keyof Product, value: unknown) { setForm((f) => ({ ...f, [key]: value })); }

  function attrField(key: string, value: string) {
    setForm((f) => ({
      ...f,
      attributes: { ...(f.attributes ?? {}), [key]: value },
    }));
  }

  function handleName(name: string) {
    setForm((f) => ({
      ...f, name,
      slug: f.slug && f.slug !== slugify(f.name ?? "") ? f.slug : slugify(name),
    }));
  }

  async function handleSave() {
    setSaving(true);
    const url = editing ? `/api/products/${editing.id}` : "/api/products";
    const method = editing ? "PATCH" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (res.ok) { setModal(null); load(); }
  }

  async function handleDelete(id: string) {
    if (!confirm("Deactivate this product?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    load();
  }

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.name.toLowerCase().includes(search.toLowerCase())
  );

  const catOptions = [
    { value: "", label: "Select category…" },
    ...categories.map((c) => ({ value: c.id, label: c.name })),
  ];

  const attrEntries = Object.entries(form.attributes ?? defaultAttributes);

  return (
    <div className="px-8 py-10">
      <PageHeader
        title="Products"
        subtitle={`${products.length} products`}
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" /> Add Product
          </Button>
        }
      />

      <div className="mb-5">
        <SearchBar value={search} onChange={setSearch} placeholder="Search products or categories…" />
      </div>

      {loading ? (
        <div className="text-center py-20 text-muted-foreground text-sm">Loading…</div>
      ) : filtered.length === 0 ? (
        <Empty message="No products found. Add your first product above." />
      ) : (
        <Table>
          <thead>
            <tr>
              <Th>Product</Th>
              <Th>Category</Th>
              <Th>Price</Th>
              <Th>Stock</Th>
              <Th>Flags</Th>
              <Th>Status</Th>
              <Th className="text-right">Actions</Th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <Tr key={p.id}>
                <Td>
                  <div className="flex items-center gap-3">
                    {p.image ? (
                      <div className="relative h-11 w-11 shrink-0 bg-secondary overflow-hidden">
                        <Image src={p.image} alt={p.name} fill className="object-cover" />
                      </div>
                    ) : (
                      <div className="h-11 w-11 bg-secondary" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-foreground">{p.name}</p>
                      <p className="text-xs text-muted-foreground font-mono">{p.slug}</p>
                    </div>
                  </div>
                </Td>
                <Td className="text-muted-foreground text-sm">{p.category?.name ?? "—"}</Td>
                <Td>
                  <span className="font-medium">${p.price.toFixed(2)}</span>
                  {p.comparePrice && (
                    <span className="text-xs text-muted-foreground line-through ml-2">${p.comparePrice.toFixed(2)}</span>
                  )}
                </Td>
                <Td>
                  <span className={p.stock < 5 ? "text-destructive font-medium" : "text-foreground"}>
                    {p.stock}
                  </span>
                </Td>
                <Td>
                  <div className="flex gap-1 flex-wrap">
                    {p.featured && <span className="text-[9px] tracking-widest uppercase bg-primary/10 text-primary px-1.5 py-0.5">Featured</span>}
                    {p.bestSeller && <span className="text-[9px] tracking-widest uppercase bg-accent/10 text-accent px-1.5 py-0.5">Best Seller</span>}
                    {p.isNew && <span className="text-[9px] tracking-widest uppercase bg-secondary text-muted-foreground px-1.5 py-0.5">New</span>}
                  </div>
                </Td>
                <Td><StatusBadge status={p.isActive ? "active" : "inactive"} /></Td>
                <Td className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => openEdit(p)}>
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(p.id)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      )}

      <Modal
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal === "create" ? "Add Product" : "Edit Product"}
      >
        <div className="space-y-4">
          <Input label="Name" name="name" value={form.name ?? ""} onChange={(e) => handleName(e.target.value)} required />
          <Input label="Slug" name="slug" value={form.slug ?? ""} onChange={(e) => field("slug", e.target.value)} required />
          <Textarea label="Description" name="description" value={form.description ?? ""} onChange={(e) => field("description", e.target.value)} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Price ($)" name="price" type="number" value={form.price ?? 0} onChange={(e) => field("price", parseFloat(e.target.value))} required />
            <Input label="Compare Price ($)" name="comparePrice" type="number" value={form.comparePrice ?? ""} onChange={(e) => field("comparePrice", e.target.value ? parseFloat(e.target.value) : undefined)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Stock" name="stock" type="number" value={form.stock ?? 0} onChange={(e) => field("stock", parseInt(e.target.value))} required />
            <Select label="Category" name="categoryId" value={form.categoryId ?? ""} onChange={(e) => field("categoryId", e.target.value)} options={catOptions} required />
          </div>

          {/* Image upload */}
          <div className="space-y-2">
            <label className="text-[10px] tracking-widest uppercase text-muted-foreground">
              Product Image
            </label>
            {form.image && (
              <div className="relative h-24 w-24 bg-secondary overflow-hidden rounded-sm">
                <Image src={form.image} alt="Product" fill className="object-cover" />
              </div>
            )}
            <div className="flex items-center gap-3">
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 text-[10px] tracking-widest uppercase bg-secondary hover:bg-secondary/80 transition-colors border border-border rounded-sm">
                <Plus className="h-4 w-4" />
                {form.image ? "Change Image" : "Upload Image"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const uploadForm = new FormData();
                    uploadForm.append("file", file);
                    const res = await fetch("/api/upload", { method: "POST", body: uploadForm });
                    if (res.ok) {
                      const { url } = await res.json();
                      field("image", url);
                    }
                  }}
                />
              </label>
              {form.image && (
                <span className="text-xs text-muted-foreground font-mono truncate max-w-[250px]">
                  {form.image}
                </span>
              )}
            </div>
          </div>

          {/* Attributes */}
          <div className="pt-2 space-y-3">
            <p className="text-[10px] tracking-widest uppercase text-muted-foreground">Product Attributes</p>
            {attrEntries.map(([key, value]) => (
              <div key={key} className="grid grid-cols-[120px_1fr] gap-3 items-center">
                <span className="text-xs text-muted-foreground">{key}</span>
                <Input
                  name={`attr-${key}`}
                  value={value}
                  onChange={(e) => attrField(key, e.target.value)}
                  placeholder={key}
                />
              </div>
            ))}
          </div>

          {/* Toggles */}
          <div className="pt-2 space-y-3">
            <p className="text-[10px] tracking-widest uppercase text-muted-foreground">Product flags</p>
            <Toggle label="Featured (appears in Featured Pieces section)" checked={!!form.featured} onChange={(v) => field("featured", v)} />
            <Toggle label="Best Seller (appears in Best Sellers carousel)" checked={!!form.bestSeller} onChange={(v) => field("bestSeller", v)} />
            <Toggle label="New Arrival" checked={!!form.isNew} onChange={(v) => field("isNew", v)} />
            <Toggle label="Active (visible in store)" checked={form.isActive !== false} onChange={(v) => field("isActive", v)} />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button variant="secondary" onClick={() => setModal(null)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? "Saving…" : modal === "create" ? "Create Product" : "Save Changes"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
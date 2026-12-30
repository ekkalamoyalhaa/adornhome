"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  PageHeader, Table, Th, Td, Tr, Button,
  Modal, Input, Textarea, SearchBar, Empty
} from "@/components/admin/ui";
import { Plus, Pencil, Trash2, Upload } from "lucide-react";

interface Category {
  id: string; name: string; slug: string; description?: string;
  image?: string; _count?: { products: number };
}

const empty = (): Partial<Category> => ({ name: "", slug: "", description: "", image: "" });

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"create" | "edit" | null>(null);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState<Partial<Category>>(empty());
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const uploadRun = useRef(0);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/categories");
    const data = await res.json();
    setCategories(data ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function resetUpload() { uploadRun.current++; setUploading(false); setUploadError(""); }
  function openCreate() { resetUpload(); setForm(empty()); setEditing(null); setModal("create"); }
  function openEdit(c: Category) { resetUpload(); setForm({ ...c }); setEditing(c); setModal("edit"); }
  function field(key: keyof Category, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }
  function handleName(name: string) {
    setForm((f) => ({
      ...f, name,
      slug: f.slug && f.slug !== slugify(f.name ?? "") ? f.slug : slugify(name),
    }));
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // lets the same file be picked again
    if (!file) return;
    const run = ++uploadRun.current;
    setUploading(true);
    setUploadError("");
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json().catch(() => null);
      if (run !== uploadRun.current) return; // form was reopened meanwhile
      if (res.ok && data?.url) field("image", data.url);
      else setUploadError(res.status === 413 ? "That image is too large." : data?.error ?? "Upload failed. Try again.");
    } catch {
      if (run === uploadRun.current) setUploadError("Upload failed. Check your connection.");
    }
    if (run === uploadRun.current) setUploading(false);
  }

  async function handleSave() {
    setSaving(true);
    const url = editing ? `/api/categories/${editing.id}` : "/api/categories";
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
    if (!confirm("Delete this category and ALL its products? This cannot be undone.")) return;
    await fetch(`/api/categories/${id}`, { method: "DELETE" });
    load();
  }

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="px-8 py-10">
      <PageHeader
        title="Categories"
        subtitle={`${categories.length} categories`}
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" /> Add Category
          </Button>
        }
      />

      <div className="mb-5">
        <SearchBar value={search} onChange={setSearch} placeholder="Search categories…" />
      </div>

      {loading ? (
        <div className="text-center py-20 text-muted-foreground text-sm">Loading…</div>
      ) : filtered.length === 0 ? (
        <Empty message="No categories yet. Add your first one above." />
      ) : (
        <>
          {/* Card grid view */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {filtered.map((c) => (
              <div key={c.id} className="bg-card border border-border rounded-sm overflow-hidden group">
                <div className="relative aspect-[4/3] bg-secondary">
                  {c.image ? (
                    <Image src={c.image} alt={c.name} fill className="object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-xs tracking-widest uppercase">No image</div>
                  )}
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors" />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-foreground text-sm">{c.name}</p>
                      <p className="text-xs text-muted-foreground font-mono mt-0.5">{c.slug}</p>
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0">{c._count?.products ?? 0} items</span>
                  </div>
                  {c.description && (
                    <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{c.description}</p>
                  )}
                  <div className="flex gap-2 mt-3">
                    <Button variant="secondary" size="sm" onClick={() => openEdit(c)}>
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(c.id)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Table view */}
          <Table>
            <thead>
              <tr>
                <Th>Category</Th>
                <Th>Slug</Th>
                <Th>Products</Th>
                <Th>Description</Th>
                <Th className="text-right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <Tr key={c.id}>
                  <Td>
                    <div className="flex items-center gap-3">
                      {c.image ? (
                        <div className="relative h-9 w-9 shrink-0 bg-secondary rounded-sm overflow-hidden">
                          <Image src={c.image} alt={c.name} fill className="object-cover" />
                        </div>
                      ) : (
                        <div className="h-9 w-9 bg-secondary rounded-sm" />
                      )}
                      <span className="font-medium text-sm">{c.name}</span>
                    </div>
                  </Td>
                  <Td className="font-mono text-xs text-muted-foreground">{c.slug}</Td>
                  <Td className="text-muted-foreground">{c._count?.products ?? 0}</Td>
                  <Td className="text-muted-foreground text-sm max-w-xs truncate">{c.description ?? "—"}</Td>
                  <Td className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm" onClick={() => openEdit(c)}>
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleDelete(c.id)}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </>
      )}

      {/* Modal */}
      <Modal
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal === "create" ? "Add Category" : "Edit Category"}
      >
        <div className="space-y-4">
          <Input label="Name" name="name" value={form.name ?? ""} onChange={(e) => handleName(e.target.value)} required />
          <Input label="Slug" name="slug" value={form.slug ?? ""} onChange={(e) => field("slug", e.target.value)} required />
          <Textarea label="Description" name="description" value={form.description ?? ""} onChange={(e) => field("description", e.target.value)} rows={3} />
          <div className="space-y-2">
            <p className="text-xs tracking-widest uppercase text-muted-foreground">Image</p>
            <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleUpload} className="hidden" />
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => fileInput.current?.click()} disabled={uploading}>
                <Upload className="h-4 w-4" /> {uploading ? "Uploading…" : form.image ? "Replace image" : "Upload image"}
              </Button>
              {form.image && !uploading && (
                <Button variant="ghost" onClick={() => field("image", "")}>Remove</Button>
              )}
            </div>
            <p className="text-xs text-muted-foreground">JPG, PNG, WebP or GIF, up to 5 MB.</p>
            {uploadError && <p role="alert" className="text-xs text-red-600">{uploadError}</p>}
          </div>
          {form.image && (
            <div className="relative aspect-video bg-secondary rounded-sm overflow-hidden">
              <Image src={form.image} alt="Preview" fill className="object-cover" onError={() => {}} />
            </div>
          )}
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button variant="secondary" onClick={() => setModal(null)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving || uploading}>
              {saving ? "Saving…" : modal === "create" ? "Create Category" : "Save Changes"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

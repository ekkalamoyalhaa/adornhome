"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  PageHeader, Table, Th, Td, Tr, StatusBadge,
  Button, Modal, Input, Textarea, Toggle, SearchBar, Empty
} from "@/components/admin/ui";
import { Plus, Pencil, Trash2, Star } from "lucide-react";

interface Testimonial {
  id: string; name: string; location?: string; text: string;
  rating: number; image?: string; isActive: boolean; sortOrder: number;
}

const empty = (): Partial<Testimonial> => ({
  name: "", location: "", text: "", rating: 5, image: "", isActive: true, sortOrder: 0,
});

function StarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] tracking-widest uppercase text-muted-foreground">Rating</label>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className="p-0.5"
          >
            <Star
              className={`h-5 w-5 transition-colors ${n <= value ? "fill-foreground text-foreground" : "text-border"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function TestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"create" | "edit" | null>(null);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [form, setForm] = useState<Partial<Testimonial>>(empty());
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    // Fetch all (including inactive) for admin — use the public endpoint for now
    const res = await fetch("/api/testimonials");
    const data = await res.json();
    setItems(data ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function openCreate() { setForm(empty()); setEditing(null); setModal("create"); }
  function openEdit(t: Testimonial) { setForm({ ...t }); setEditing(t); setModal("edit"); }
  function field(key: keyof Testimonial, value: unknown) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSave() {
    setSaving(true);
    const url = editing ? `/api/testimonials/${editing.id}` : "/api/testimonials";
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
    if (!confirm("Delete this testimonial?")) return;
    await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    load();
  }

  async function toggleActive(t: Testimonial) {
    await fetch(`/api/testimonials/${t.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !t.isActive }),
    });
    load();
  }

  const filtered = items.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="px-8 py-10">
      <PageHeader
        title="Testimonials"
        subtitle={`${items.length} testimonials · shown on store homepage and about page`}
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" /> Add Testimonial
          </Button>
        }
      />

      <div className="mb-5">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or text…" />
      </div>

      {loading ? (
        <div className="text-center py-20 text-muted-foreground text-sm">Loading…</div>
      ) : filtered.length === 0 ? (
        <Empty message="No testimonials yet. Add your first one above." />
      ) : (
        <Table>
          <thead>
            <tr>
              <Th>Customer</Th>
              <Th>Review</Th>
              <Th>Rating</Th>
              <Th>Order</Th>
              <Th>Status</Th>
              <Th className="text-right">Actions</Th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <Tr key={t.id}>
                <Td>
                  <div className="flex items-center gap-3">
                    {t.image ? (
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden bg-secondary">
                        <Image src={t.image} alt={t.name} fill className="object-cover object-top" />
                      </div>
                    ) : (
                      <div className="h-10 w-10 bg-secondary flex items-center justify-center shrink-0">
                        <span className="font-serif text-lg text-muted-foreground">{t.name.charAt(0)}</span>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-foreground">{t.name}</p>
                      {t.location && <p className="text-xs text-muted-foreground">{t.location}</p>}
                    </div>
                  </div>
                </Td>
                <Td>
                  <p className="text-sm text-muted-foreground max-w-xs truncate">{t.text}</p>
                </Td>
                <Td>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-3.5 w-3.5 ${i < t.rating ? "fill-foreground text-foreground" : "text-border"}`} />
                    ))}
                  </div>
                </Td>
                <Td className="text-muted-foreground text-sm">{t.sortOrder}</Td>
                <Td>
                  <button onClick={() => toggleActive(t)}>
                    <StatusBadge status={t.isActive ? "active" : "inactive"} />
                  </button>
                </Td>
                <Td className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => openEdit(t)}>
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(t.id)}>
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
        title={modal === "create" ? "Add Testimonial" : "Edit Testimonial"}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Customer Name" name="name" value={form.name ?? ""} onChange={(e) => field("name", e.target.value)} required />
            <Input label="Location" name="location" value={form.location ?? ""} onChange={(e) => field("location", e.target.value)} placeholder="Malé, Maldives" />
          </div>
          <Textarea label="Review Text" name="text" value={form.text ?? ""} onChange={(e) => field("text", e.target.value)} rows={4} />
          <StarPicker value={form.rating ?? 5} onChange={(v) => field("rating", v)} />
          <Input label="Customer Photo URL" name="image" value={form.image ?? ""} onChange={(e) => field("image", e.target.value)} placeholder="/images/customer-photo.jpg" />
          {form.image && (
            <div className="relative aspect-video bg-secondary overflow-hidden">
              <Image src={form.image} alt="Preview" fill className="object-cover object-top" onError={() => {}} />
            </div>
          )}
          <Input label="Sort Order (lower = first)" name="sortOrder" type="number" value={form.sortOrder ?? 0} onChange={(e) => field("sortOrder", parseInt(e.target.value))} />
          <Toggle label="Show on site" checked={form.isActive !== false} onChange={(v) => field("isActive", v)} />
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button variant="secondary" onClick={() => setModal(null)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? "Saving…" : modal === "create" ? "Add Testimonial" : "Save Changes"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

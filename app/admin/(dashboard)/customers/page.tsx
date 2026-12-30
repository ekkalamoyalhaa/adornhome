"use client";

import { useEffect, useState } from "react";
import {
  PageHeader, Table, Th, Td, Tr, Button,
  Modal, Input, SearchBar, Empty
} from "@/components/admin/ui";
import { Plus, User } from "lucide-react";

interface Customer {
  id: string; name: string; email: string; phone?: string;
  createdAt: string; orderCount: number; totalSpent: number;
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const params = new URLSearchParams({ limit: "50" });
    if (search) params.set("search", search);
    const res = await fetch(`/api/customers?${params}`);
    const data = await res.json();
    setCustomers(data.customers ?? []);
    setTotal(data.total ?? 0);
    setLoading(false);
  }

  useEffect(() => { load(); }, [search]);

  function field(key: string, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleCreate() {
    setSaving(true);
    const res = await fetch("/api/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (res.ok) { setModal(false); setForm({ name: "", email: "", phone: "", password: "" }); load(); }
  }

  return (
    <div className="px-8 py-10">
      <PageHeader
        title="Customers"
        subtitle={`${total} customers`}
        action={
          <Button onClick={() => setModal(true)}>
            <Plus className="h-4 w-4" /> Add Customer
          </Button>
        }
      />

      <div className="mb-5">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or email…" />
      </div>

      {loading ? (
        <div className="text-center py-20 text-muted-foreground text-sm">Loading…</div>
      ) : customers.length === 0 ? (
        <Empty message="No customers found." />
      ) : (
        <Table>
          <thead>
            <tr>
              <Th>Customer</Th>
              <Th>Phone</Th>
              <Th>Orders</Th>
              <Th>Total Spent</Th>
              <Th>Joined</Th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <Tr key={c.id}>
                <Td>
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center shrink-0">
                      <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{c.name}</p>
                      <p className="text-xs text-muted-foreground">{c.email}</p>
                    </div>
                  </div>
                </Td>
                <Td className="text-muted-foreground text-sm">{c.phone ?? "—"}</Td>
                <Td className="text-muted-foreground text-sm">{c.orderCount}</Td>
                <Td className="font-medium">${(c.totalSpent ?? 0).toFixed(2)}</Td>
                <Td className="text-muted-foreground text-xs">
                  {new Date(c.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      )}

      <Modal open={modal} onClose={() => setModal(false)} title="Add Customer">
        <div className="space-y-4">
          <Input label="Full Name" name="name" value={form.name} onChange={(e) => field("name", e.target.value)} required />
          <Input label="Email" name="email" type="email" value={form.email} onChange={(e) => field("email", e.target.value)} required />
          <Input label="Phone" name="phone" value={form.phone} onChange={(e) => field("phone", e.target.value)} />
          <Input label="Password" name="password" type="password" value={form.password} onChange={(e) => field("password", e.target.value)} required />
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button variant="secondary" onClick={() => setModal(false)}>Cancel</Button>
            <Button onClick={handleCreate} disabled={saving}>
              {saving ? "Creating…" : "Create Customer"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

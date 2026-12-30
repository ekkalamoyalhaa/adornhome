"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  PageHeader, Table, Th, Td, Tr, StatusBadge,
  Button, Select, SearchBar, Empty, Modal, Input
} from "@/components/admin/ui";
import { Eye, Plus, Trash2 } from "lucide-react";

interface Product {
  id: string; name: string; price: number; image?: string; stock: number;
}

interface OrderItem {
  productId: string; name: string; price: number; quantity: number; image?: string;
}

// FIXED: Order items include product and price for detail view
interface Order {
  id: string; orderNumber: string; status: string; total: number;
  createdAt: string; user: { name: string; email: string };
  items: { quantity: number; price: number; product?: { name: string; image: string } }[];
}

const statuses = [
  { value: "", label: "All statuses" },
  { value: "PENDING", label: "Pending" },
  { value: "PROCESSING", label: "Processing" },
  { value: "SHIPPED", label: "Shipped" },
  { value: "DELIVERED", label: "Delivered" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "REFUNDED", label: "Refunded" },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [detailOrder, setDetailOrder] = useState<Order | null>(null);

  const [createModal, setCreateModal] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [creating, setCreating] = useState(false);

  async function load() {
    setLoading(true);
    const params = new URLSearchParams({ limit: "50" });
    if (statusFilter) params.set("status", statusFilter);
    if (search) params.set("search", search);
    const res = await fetch(`/api/orders?${params}`);
    const data = await res.json();
    setOrders(data.orders ?? []);
    setTotal(data.total ?? 0);
    setLoading(false);
  }

  async function loadProducts() {
    const res = await fetch("/api/products?limit=100&isActive=true");
    const data = await res.json();
    setProducts(data.products ?? []);
  }

  useEffect(() => { load(); }, [statusFilter, search]);

  function openCreate() {
    setOrderItems([]);
    setCustomerName("");
    setCustomerEmail("");
    setCustomerPhone("");
    setShippingAddress("");
    setOrderNotes("");
    loadProducts();
    setCreateModal(true);
  }

  function addItem(product: Product) {
    const existing = orderItems.find(i => i.productId === product.id);
    if (existing) {
      setOrderItems(items => items.map(i => 
        i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      setOrderItems(items => [...items, {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
      }]);
    }
  }

  function removeItem(productId: string) {
    setOrderItems(items => items.filter(i => i.productId !== productId));
  }

  function updateQuantity(productId: string, quantity: number) {
    if (quantity < 1) {
      removeItem(productId);
      return;
    }
    setOrderItems(items => items.map(i => 
      i.productId === productId ? { ...i, quantity } : i
    ));
  }

  const orderSubtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const orderShipping = orderSubtotal > 100 ? 0 : 15;
  const orderTotal = orderSubtotal + orderShipping;

  async function handleCreateOrder() {
    if (!customerName || !customerEmail || orderItems.length === 0) return;
    
    setCreating(true);
    const res = await fetch("/api/orders/b2b", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress,
        notes: orderNotes,
        items: orderItems.map(i => ({
          productId: i.productId,
          quantity: i.quantity,
          price: i.price,
        })),
      }),
    });
    setCreating(false);

    if (res.ok) {
      setCreateModal(false);
      load();
    }
  }

  async function updateStatus(id: string, status: string) {
    setUpdating(id);
    await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setUpdating(null);
    load();
  }

  async function openDetail(order: Order) {
    const res = await fetch(`/api/orders/${order.id}`);
    const data = await res.json();
    setDetailOrder(data);
  }

  return (
    <div className="px-8 py-10">
      <PageHeader
        title="Orders"
        subtitle={`${total} total orders`}
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" /> New Order
          </Button>
        }
      />

      <div className="flex gap-3 mb-5">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by order # or customer…" />
        </div>
        <div className="w-48">
          <Select
            label=""
            name="status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={statuses}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-muted-foreground text-sm">Loading…</div>
      ) : orders.length === 0 ? (
        <Empty message="No orders match your filters." />
      ) : (
        <Table>
          <thead>
            <tr>
              <Th>Order #</Th>
              <Th>Customer</Th>
              <Th>Items</Th>
              <Th>Total</Th>
              <Th>Date</Th>
              <Th>Status</Th>
              <Th className="text-right">Actions</Th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <Tr key={o.id}>
                <Td>
                  <button onClick={() => openDetail(o)} className="font-mono text-xs hover:underline text-foreground">
                    #{o.orderNumber.slice(-8).toUpperCase()}
                  </button>
                </Td>
                <Td>
                  <p className="text-sm font-medium text-foreground">{o.user?.name}</p>
                  <p className="text-xs text-muted-foreground">{o.user?.email}</p>
                </Td>
                <Td className="text-muted-foreground text-sm">
                  {(o.items ?? []).reduce((s, i) => s + i.quantity, 0)} items
                </Td>
                <Td className="font-medium">${o.total.toFixed(2)}</Td>
                <Td className="text-muted-foreground text-xs">
                  {new Date(o.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </Td>
                <Td><StatusBadge status={o.status} /></Td>
                <Td className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <select
                      value={o.status}
                      disabled={updating === o.id}
                      onChange={(e) => updateStatus(o.id, e.target.value)}
                      className="text-xs border border-border bg-background rounded-sm px-2 py-1 text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                    >
                      {statuses.slice(1).map((s) => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                    <Button variant="ghost" size="sm" onClick={() => openDetail(o)}>
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* Create Order Modal */}
      <Modal
        open={createModal}
        onClose={() => setCreateModal(false)}
        title="Create B2B Order"
      >
        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
          <div className="space-y-3">
            <p className="text-[10px] tracking-widest uppercase text-muted-foreground">Customer</p>
            {/* FIXED: Added name prop to all Input components */}
            <Input name="customerName" label="Name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} required />
            <Input name="customerEmail" label="Email" type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} required />
            <Input name="customerPhone" label="Phone" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} />
            <Input name="shippingAddress" label="Shipping Address" value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} />
          </div>

          <div className="space-y-3">
            <p className="text-[10px] tracking-widest uppercase text-muted-foreground">Add Products</p>
            <div className="border border-border rounded-sm max-h-40 overflow-y-auto">
              {products.map((p) => (
                <button
                  key={p.id}
                  onClick={() => addItem(p)}
                  className="w-full flex items-center gap-3 px-3 py-2 hover:bg-secondary transition-colors text-left border-b border-border/50 last:border-0"
                >
                  {p.image && (
                    <div className="relative h-8 w-8 shrink-0 bg-secondary overflow-hidden">
                      <Image src={p.image} alt={p.name} fill className="object-cover" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{p.name}</p>
                    <p className="text-xs text-muted-foreground">${p.price.toFixed(2)} · Stock: {p.stock}</p>
                  </div>
                  <Plus className="h-4 w-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>

          {orderItems.length > 0 && (
            <div className="space-y-2">
              <p className="text-[10px] tracking-widest uppercase text-muted-foreground">Order Items</p>
              {orderItems.map((item) => (
                <div key={item.productId} className="flex items-center gap-3 py-2 border-b border-border/50">
                  {item.image && (
                    <div className="relative h-10 w-10 shrink-0 bg-secondary overflow-hidden">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">${item.price.toFixed(2)} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.productId, parseInt(e.target.value))}
                      className="w-16 text-center text-sm border border-border rounded-sm px-2 py-1"
                    />
                    <button onClick={() => removeItem(item.productId)} className="p-1 hover:text-destructive transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-sm font-medium w-20 text-right">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}

              <div className="bg-secondary rounded-sm p-3 space-y-1 text-sm mt-3">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span><span>${orderSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span><span>{orderShipping === 0 ? "Free" : `$${orderShipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between font-semibold text-foreground border-t border-border pt-1 mt-1">
                  <span>Total</span><span>${orderTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}

          {/* FIXED: Added name prop */}
          <Input name="orderNotes" label="Notes" value={orderNotes} onChange={(e) => setOrderNotes(e.target.value)} />

          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button variant="secondary" onClick={() => setCreateModal(false)}>Cancel</Button>
            <Button 
              onClick={handleCreateOrder} 
              disabled={creating || !customerName || !customerEmail || orderItems.length === 0}
            >
              {creating ? "Creating…" : `Create Order · $${orderTotal.toFixed(2)}`}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Order detail modal */}
      <Modal
        open={!!detailOrder}
        onClose={() => setDetailOrder(null)}
        title={detailOrder ? `Order #${detailOrder.orderNumber.slice(-8).toUpperCase()}` : ""}
      >
        {detailOrder && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-1">Customer</p>
                <p className="font-medium">{detailOrder.user?.name}</p>
                <p className="text-muted-foreground">{detailOrder.user?.email}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-1">Status</p>
                <StatusBadge status={detailOrder.status} />
              </div>
            </div>

            <div>
              <p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-3">Items</p>
              <div className="space-y-2">
                {detailOrder.items?.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 py-2 border-b border-border/50">
                    {item.product?.image && (
                      <img src={item.product.image} alt="" className="h-10 w-10 object-cover rounded-sm bg-secondary" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.product?.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-secondary rounded-sm p-4 space-y-1 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span><span>${(detailOrder as unknown as { subtotal: number }).subtotal?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span><span>${(detailOrder as unknown as { tax: number }).tax?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span><span>${(detailOrder as unknown as { shipping: number }).shipping?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold text-foreground border-t border-border pt-1 mt-1">
                <span>Total</span><span>${detailOrder.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
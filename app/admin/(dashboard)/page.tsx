import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { StatCard, Table, Th, Td, Tr, StatusBadge } from "@/components/admin/ui";

async function getData(token: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/dashboard`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function AdminDashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  if (!token) redirect("/admin/login");

  const data = await getData(token);
  if (!data) redirect("/admin/login");

  const { revenue, orders, customers, recentOrders, topProducts } = data;

  return (
    <div className="px-8 py-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-serif text-4xl font-light text-foreground">Overview</h1>
        <p className="text-sm text-muted-foreground mt-1 tracking-wide">
          {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard
          label="Total Revenue"
          value={`$${(revenue.total ?? 0).toLocaleString("en", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`}
          sub={`$${(revenue.thisMonth ?? 0).toFixed(0)} this month`}
          accent
        />
        <StatCard
          label="Total Orders"
          value={(orders.total ?? 0).toLocaleString()}
          sub={`${orders.pending ?? 0} pending`}
        />
        <StatCard
          label="Customers"
          value={(customers.total ?? 0).toLocaleString()}
          sub={`+${customers.newThisMonth ?? 0} this month`}
        />
        <StatCard
          label="This Month"
          value={`$${(revenue.thisMonth ?? 0).toFixed(0)}`}
          sub={
            revenue.growth != null
              ? `${revenue.growth > 0 ? "+" : ""}${revenue.growth.toFixed(1)}% vs last month`
              : "First month"
          }
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent orders */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-light text-foreground">Recent Orders</h2>
            <Link href="/admin/orders" className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">
              View all →
            </Link>
          </div>
          <Table>
            <thead>
              <tr>
                <Th>Order</Th>
                <Th>Customer</Th>
                <Th>Total</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {(recentOrders ?? []).map((order: {
                id: string; orderNumber: string;
                user: { name: string }; total: number; status: string;
              }) => (
                <Tr key={order.id}>
                  <Td>
                    <Link href={`/admin/orders/${order.id}`} className="font-mono text-xs hover:underline">
                      #{order.orderNumber.slice(-8).toUpperCase()}
                    </Link>
                  </Td>
                  <Td className="text-muted-foreground">{order.user?.name}</Td>
                  <Td className="font-medium">${order.total.toFixed(2)}</Td>
                  <Td><StatusBadge status={order.status} /></Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </div>

        {/* Top products */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-light text-foreground">Top Products</h2>
            <Link href="/admin/products" className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">
              All →
            </Link>
          </div>
          <div className="bg-card border border-border rounded-sm divide-y divide-border/50">
            {(topProducts ?? []).map((item: {
              productId: string;
              product: { name: string; image: string };
              _sum: { price: number };
              _count: { productId: number };
            }, i: number) => (
              <div key={item.productId} className="flex items-center gap-3 px-4 py-3">
                <span className="text-xs text-muted-foreground w-4">{i + 1}</span>
                {item.product?.image && (
                  <img src={item.product.image} alt="" className="h-9 w-9 object-cover rounded-sm bg-secondary" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{item.product?.name}</p>
                  <p className="text-xs text-muted-foreground">{item._count.productId} sold</p>
                </div>
                <span className="text-sm font-medium text-foreground">${(item._sum.price ?? 0).toFixed(0)}</span>
              </div>
            ))}
            {(!topProducts || topProducts.length === 0) && (
              <p className="px-4 py-6 text-sm text-muted-foreground text-center">No sales yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

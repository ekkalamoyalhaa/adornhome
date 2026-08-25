import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// GET /api/dashboard — admin only
export async function GET(request: NextRequest) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

  const [
    totalRevenue,
    monthRevenue,
    lastMonthRevenue,
    totalOrders,
    monthOrders,
    pendingOrders,
    totalCustomers,
    newCustomers,
    topProducts,
    recentOrders,
    ordersByStatus,
    revenueByMonth,
  ] = await Promise.all([
    // All-time revenue
    prisma.order.aggregate({
      where: { status: { notIn: ["CANCELLED", "REFUNDED"] } },
      _sum: { total: true },
    }),
    // This month revenue
    prisma.order.aggregate({
      where: {
        status: { notIn: ["CANCELLED", "REFUNDED"] },
        createdAt: { gte: startOfMonth },
      },
      _sum: { total: true },
    }),
    // Last month revenue
    prisma.order.aggregate({
      where: {
        status: { notIn: ["CANCELLED", "REFUNDED"] },
        createdAt: { gte: startOfLastMonth, lte: endOfLastMonth },
      },
      _sum: { total: true },
    }),
    // Total orders
    prisma.order.count(),
    // This month orders
    prisma.order.count({ where: { createdAt: { gte: startOfMonth } } }),
    // Pending orders
    prisma.order.count({ where: { status: "PENDING" } }),
    // Total customers
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    // New customers this month
    prisma.user.count({
      where: { role: "CUSTOMER", createdAt: { gte: startOfMonth } },
    }),
    // Top 5 products by revenue
    prisma.orderItem.groupBy({
      by: ["productId"],
      _sum: { price: true },
      _count: { productId: true },
      orderBy: { _sum: { price: "desc" } },
      take: 5,
    }),
    // Recent 5 orders
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { name: true, email: true } },
        items: { select: { quantity: true } },
      },
    }),
    // Orders by status
    prisma.order.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
    // Revenue for last 6 months (raw query for grouping by month)
    prisma.$queryRaw<{ month: string; revenue: number }[]>`
      SELECT
        TO_CHAR(DATE_TRUNC('month', "createdAt"), 'YYYY-MM') AS month,
        SUM(total)::float AS revenue
      FROM "Order"
      WHERE "createdAt" >= NOW() - INTERVAL '6 months'
        AND status NOT IN ('CANCELLED', 'REFUNDED')
      GROUP BY DATE_TRUNC('month', "createdAt")
      ORDER BY DATE_TRUNC('month', "createdAt") ASC
    `,
  ]);

  // Hydrate product names for top products
  const productIds = topProducts.map((p) => p.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
    select: { id: true, name: true, image: true },
  });

  const topProductsHydrated = topProducts.map((p) => ({
    ...p,
    product: products.find((pr) => pr.id === p.productId),
  }));

  const thisMonth = monthRevenue._sum.total ?? 0;
  const lastMonth = lastMonthRevenue._sum.total ?? 0;
  const revenueGrowth =
    lastMonth > 0 ? ((thisMonth - lastMonth) / lastMonth) * 100 : null;

  return NextResponse.json({
    revenue: {
      total: totalRevenue._sum.total ?? 0,
      thisMonth,
      lastMonth,
      growth: revenueGrowth,
    },
    orders: {
      total: totalOrders,
      thisMonth: monthOrders,
      pending: pendingOrders,
      byStatus: ordersByStatus,
    },
    customers: {
      total: totalCustomers,
      newThisMonth: newCustomers,
    },
    topProducts: topProductsHydrated,
    recentOrders,
    revenueByMonth,
  });
}

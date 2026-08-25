import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { hashPassword } from "@/lib/auth";

// GET /api/customers — admin only
export async function GET(request: NextRequest) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search");
  const page = Number(searchParams.get("page") ?? 1);
  const limit = Number(searchParams.get("limit") ?? 20);

  const where = {
    role: "CUSTOMER" as const,
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" as const } },
            { email: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [customers, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: {
        id: true, email: true, name: true, phone: true,
        address: true, createdAt: true,
        _count: { select: { orders: true } },
        orders: {
          select: { total: true },
          orderBy: { createdAt: "desc" },
        },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.user.count({ where }),
  ]);

  // Compute lifetime value per customer
  const enriched = customers.map((c) => ({
    ...c,
    totalSpent: c.orders.reduce((sum, o) => sum + o.total, 0),
    orders: undefined, // strip raw orders array from response
    orderCount: c._count.orders,
  }));

  return NextResponse.json({ customers: enriched, total, page, limit });
}

// POST /api/customers — admin creates a customer
export async function POST(request: NextRequest) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { email, name, phone, password } = await request.json();
  if (!email || !name || !password) {
    return NextResponse.json(
      { error: "email, name and password are required" },
      { status: 400 }
    );
  }

  const passwordHash = await hashPassword(password);
  const customer = await prisma.user.create({
    data: { email, name, phone, passwordHash, role: "CUSTOMER" },
    select: { id: true, email: true, name: true, phone: true, createdAt: true },
  });
  return NextResponse.json(customer, { status: 201 });
}

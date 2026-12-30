import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// GET /api/orders — admin only, paginated
export async function GET(request: NextRequest) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const page = Number(searchParams.get("page") ?? 1);
  const limit = Number(searchParams.get("limit") ?? 20);
  const search = searchParams.get("search");

  const where = {
    ...(status ? { status: status as never } : {}),
    ...(search
      ? {
          OR: [
            { orderNumber: { contains: search, mode: "insensitive" as const } },
            { user: { name: { contains: search, mode: "insensitive" as const } } },
            { user: { email: { contains: search, mode: "insensitive" as const } } },
          ],
        }
      : {}),
  };

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true } },
        items: { include: { product: { select: { id: true, name: true, image: true } } } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.order.count({ where }),
  ]);

  return NextResponse.json({ orders, total, page, limit });
}

// POST /api/orders — create order (storefront checkout)
export async function POST(request: NextRequest) {
  // No public checkout yet, so only admins may create orders here
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { userId, items, shippingAddress, notes } = body;

  if (!userId || !items?.length) {
    return NextResponse.json({ error: "userId and items are required" }, { status: 400 });
  }

  // Fetch product prices from DB (never trust client-sent prices)
  const productIds = items.map((i: { productId: string }) => i.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds }, isActive: true },
  });

  const orderItems = items.map((item: { productId: string; quantity: number }) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) throw new Error(`Product ${item.productId} not found`);
    return { productId: item.productId, quantity: item.quantity, price: product.price };
  });

  const subtotal = orderItems.reduce(
    (sum: number, i: { quantity: number; price: number }) => sum + i.quantity * i.price,
    0
  );
  const tax = Math.round(subtotal * 0.1 * 100) / 100;
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const total = subtotal + tax + shipping;

  const order = await prisma.order.create({
    data: {
      userId,
      subtotal,
      tax,
      shipping,
      total,
      notes,
      shippingAddress: shippingAddress ? JSON.stringify(shippingAddress) : null,
      items: { create: orderItems },
    },
    include: {
      items: { include: { product: true } },
      user: { select: { id: true, name: true, email: true } },
    },
  });

  return NextResponse.json(order, { status: 201 });
}

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const {
    customerName,
    customerEmail,
    customerPhone,
    shippingAddress,
    items,
    notes,
  } = body;

  if (!customerName || !customerEmail || !items?.length) {
    return NextResponse.json(
      { error: "customerName, customerEmail, and items are required" },
      { status: 400 }
    );
  }

  const subtotal = items.reduce(
    (sum: number, item: { quantity: number; price: number }) => sum + item.quantity * item.price,
    0
  );
  const tax = Math.round(subtotal * 0.1 * 100) / 100;
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const total = subtotal + tax + shipping;

  let user = await prisma.user.findUnique({
    where: { email: customerEmail },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        email: customerEmail,
        name: customerName,
        phone: customerPhone || null,
        passwordHash: "",
        role: "CUSTOMER",
      },
    });
  }

  const order = await prisma.order.create({
    data: {
      orderNumber: `B2B-${Date.now().toString(36).toUpperCase()}`,
      status: "PENDING",
      subtotal,
      tax,
      shipping,
      total,
      notes: notes || null,
      shippingAddress: shippingAddress || null,
      userId: user.id,
      items: {
        create: items.map((item: { productId: string; quantity: number; price: number }) => ({
          quantity: item.quantity,
          price: item.price,
          productId: item.productId,
        })),
      },
    },
    include: {
      user: { select: { id: true, name: true, email: true } },
      items: {
        include: {
          product: { select: { id: true, name: true, image: true, slug: true } },
        },
      },
    },
  });

  return NextResponse.json(order, { status: 201 });
}
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

type Params = { params: Promise<{ id: string }> };

// GET /api/products/:id — public
export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: { category: true },
  });
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(product);
}

// PATCH /api/products/:id — admin only
export async function PATCH(request: NextRequest, { params }: Params) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await request.json();

  const data: Record<string, unknown> = {};
  const allowed = [
    "name", "slug", "description", "price", "comparePrice",
    "image", "stock", "isNew", "featured", "bestSeller", "isActive", "categoryId", "attributes",
  ];
  for (const key of allowed) {
    if (key in body) data[key] = body[key];
  }
  if ("images" in body) data.images = JSON.stringify(body.images);
  if ("price" in body) data.price = Number(body.price);
  if ("comparePrice" in body)
    data.comparePrice = body.comparePrice ? Number(body.comparePrice) : null;
  if ("stock" in body) data.stock = Number(body.stock);

  const product = await prisma.product.update({
    where: { id },
    data,
    include: { category: true },
  });
  return NextResponse.json(product);
}

// DELETE /api/products/:id — admin only
export async function DELETE(request: NextRequest, { params }: Params) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  await prisma.product.update({ where: { id }, data: { isActive: false } });
  return NextResponse.json({ message: "Product deactivated" });
}
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: Params) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const { name, slug, description, image } = await request.json();

  const category = await prisma.category.update({
    where: { id },
    data: { name, slug, description, image },
  });
  return NextResponse.json(category);
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  // Delete all products in this category first, then delete the category
  await prisma.$transaction([
    prisma.orderItem.deleteMany({
      where: { product: { categoryId: id } },
    }),
    prisma.product.deleteMany({
      where: { categoryId: id },
    }),
    prisma.category.delete({
      where: { id },
    }),
  ]);

  return NextResponse.json({ message: "Category and its products deleted" });
}
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");
  const isNew = searchParams.get("new");
  const bestSeller = searchParams.get("bestSeller");
  const search = searchParams.get("search");
  const page = Number(searchParams.get("page") ?? 1);
  const limit = Number(searchParams.get("limit") ?? 20);

  const where = {
    isActive: true,
    ...(category ? { category: { slug: category } } : {}),
    ...(featured === "true" ? { featured: true } : {}),
    ...(isNew === "true" ? { isNew: true } : {}),
    ...(bestSeller === "true" ? { bestSeller: true } : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" as const } },
            { description: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: { select: { id: true, name: true, slug: true } } },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.product.count({ where }),
  ]);

  return NextResponse.json({ products, total, page, limit });
}

export async function POST(request: NextRequest) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const {
    name, slug, description, price, comparePrice,
    image, images, stock, isNew, featured, bestSeller, isActive, categoryId, attributes,
  } = body;

  if (!name || !slug || !price || !categoryId) {
    return NextResponse.json(
      { error: "name, slug, price and categoryId are required" },
      { status: 400 }
    );
  }

  try {
    const product = await prisma.product.create({
      data: {
        name, slug, description,
        price: Number(price),
        comparePrice: comparePrice ? Number(comparePrice) : null,
        image,
        images: images && Array.isArray(images) ? JSON.stringify(images) : null,
        stock: Number(stock ?? 0),
        isNew: Boolean(isNew),
        featured: Boolean(featured),
        bestSeller: Boolean(bestSeller),
        isActive: isActive !== false,
        attributes: attributes ?? undefined,
        categoryId,
      },
      include: { category: true },
    });
    return NextResponse.json(product, { status: 201 });
  } catch (error: unknown) {
    if ((error as { code?: string }).code === "P2002") {
      return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
    }
    throw error;
  }
}
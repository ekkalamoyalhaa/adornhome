import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params;
  const t = await prisma.testimonial.findUnique({ where: { id } });
  if (!t) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(t);
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await request.json();

  const data: Record<string, unknown> = {};
  const allowed = ["name", "location", "text", "rating", "image", "isActive", "sortOrder"];
  for (const key of allowed) {
    if (key in body) data[key] = body[key];
  }
  if ("rating" in body) data.rating = Number(body.rating);
  if ("sortOrder" in body) data.sortOrder = Number(body.sortOrder);

  const t = await prisma.testimonial.update({ where: { id }, data });
  return NextResponse.json(t);
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  await prisma.testimonial.delete({ where: { id } });
  return NextResponse.json({ message: "Deleted" });
}

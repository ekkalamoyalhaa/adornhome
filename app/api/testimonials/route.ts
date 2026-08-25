import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// GET /api/testimonials — public
export async function GET() {
  const testimonials = await prisma.testimonial.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json(testimonials);
}

// POST /api/testimonials — admin only
export async function POST(request: NextRequest) {
  const admin = await requireAdmin(request);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { name, location, text, rating, image, isActive, sortOrder } = await request.json();

  if (!name || !text) {
    return NextResponse.json({ error: "name and text are required" }, { status: 400 });
  }

  const testimonial = await prisma.testimonial.create({
    data: {
      name,
      location,
      text,
      rating: Number(rating ?? 5),
      image,
      isActive: isActive !== false,
      sortOrder: Number(sortOrder ?? 0),
    },
  });
  return NextResponse.json(testimonial, { status: 201 });
}

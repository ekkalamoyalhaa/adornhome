import "dotenv/config";
import { PrismaClient } from "../lib/generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // ── Categories ──────────────────────────────────────────────────────────────
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "dishes" },
      update: {},
      create: { name: "Dishes", slug: "dishes", description: "Handcrafted ceramic dishes and bowls", image: "/images/category-dishes.jpg" },
    }),
    prisma.category.upsert({
      where: { slug: "trays" },
      update: {},
      create: { name: "Trays", slug: "trays", description: "Artisan serving trays in wood and terracotta", image: "/images/category-trays.jpg" },
    }),
    prisma.category.upsert({
      where: { slug: "candles" },
      update: {},
      create: { name: "Candles", slug: "candles", description: "Hand-poured soy candles with natural fragrances", image: "/images/category-candles.jpg" },
    }),
    prisma.category.upsert({
      where: { slug: "vases" },
      update: {},
      create: { name: "Vases", slug: "vases", description: "Sculptural ceramic vases for any space", image: "/images/category-vases.jpg" },
    }),
    prisma.category.upsert({
      where: { slug: "decor" },
      update: {},
      create: { name: "Decor", slug: "decor", description: "Curated home accessories", image: "/images/category-decor.jpg" },
    }),
  ]);
  console.log(`✅ ${categories.length} categories`);

  // ── Products ─────────────────────────────────────────────────────────────────
  const cat = (slug: string) => categories.find((c) => c.slug === slug)!.id;

  const productData = [
    { name: "Speckled Ceramic Bowl", slug: "speckled-ceramic-bowl", price: 48, stock: 25, featured: true, isNew: false, image: "/images/product-bowl.jpg", categoryId: cat("dishes"), description: "Hand-thrown ceramic bowl with natural speckled glaze." },
    { name: "Terracotta Serving Tray", slug: "terracotta-serving-tray", price: 65, stock: 18, featured: true, isNew: false, image: "/images/product-tray.jpg", categoryId: cat("trays"), description: "Rustic terracotta tray perfect for entertaining." },
    { name: "Amber Glass Candle", slug: "amber-glass-candle", price: 34, comparePrice: 42, stock: 42, featured: true, isNew: false, image: "/images/product-candle.jpg", categoryId: cat("candles"), description: "Hand-poured soy wax candle, warm vanilla & sandalwood." },
    { name: "Sculptural Ceramic Vase", slug: "sculptural-ceramic-vase", price: 78, stock: 12, featured: true, isNew: true, image: "/images/product-vase.jpg", categoryId: cat("vases"), description: "Elegant ribbed ceramic vase with organic curves." },
    { name: "Linen Table Runner", slug: "linen-table-runner", price: 52, stock: 30, featured: false, isNew: true, image: "/images/product-runner.jpg", categoryId: cat("decor"), description: "Natural linen runner in warm cream, pre-washed." },
    { name: "Stoneware Dinner Plate", slug: "stoneware-dinner-plate", price: 38, stock: 48, featured: false, isNew: true, image: "/images/product-plate.jpg", categoryId: cat("dishes"), description: "Minimalist stoneware with reactive glaze." },
    { name: "Brass Candle Holder", slug: "brass-candle-holder", price: 45, stock: 22, featured: false, isNew: true, image: "/images/product-holder.jpg", categoryId: cat("decor"), description: "Solid brass holder with aged patina." },
    { name: "Cedar Wood Tray", slug: "cedar-wood-tray", price: 85, stock: 8, featured: false, isNew: false, image: "/images/product-wood-tray.jpg", categoryId: cat("trays"), description: "Live-edge cedar tray, food safe finish." },
  ];

  for (const p of productData) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: { ...p, images: JSON.stringify([p.image]) },
    });
  }
  console.log(`✅ ${productData.length} products`);

  // ── Admin user ───────────────────────────────────────────────────────────────
  const adminHash = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: { email: "admin@example.com", name: "Admin User", passwordHash: adminHash, role: "ADMIN" },
  });
  console.log(`✅ Admin: ${admin.email} / password: admin123`);

  // ── Sample customers ──────────────────────────────────────────────────────────
  const customerHash = await bcrypt.hash("password123", 10);
  const customers = await Promise.all([
    prisma.user.upsert({
      where: { email: "sarah@example.com" },
      update: {},
      create: { email: "sarah@example.com", name: "Sarah Johnson", passwordHash: customerHash, role: "CUSTOMER", phone: "+1 503 555 0101" },
    }),
    prisma.user.upsert({
      where: { email: "michael@example.com" },
      update: {},
      create: { email: "michael@example.com", name: "Michael Chen", passwordHash: customerHash, role: "CUSTOMER", phone: "+1 512 555 0202" },
    }),
  ]);
  console.log(`✅ ${customers.length} sample customers`);

  // ── Sample orders ─────────────────────────────────────────────────────────────
  const allProducts = await prisma.product.findMany();
  const statuses = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED"] as const;

  for (const customer of customers) {
    const picked = allProducts.slice(0, Math.floor(Math.random() * 3) + 1);
    const items = picked.map((p) => ({
      productId: p.id,
      quantity: Math.floor(Math.random() * 2) + 1,
      price: p.price,
    }));
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const tax = Math.round(subtotal * 0.1 * 100) / 100;
    const shipping = subtotal >= 100 ? 0 : 9.99;

    await prisma.order.create({
      data: {
        userId: customer.id,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        subtotal,
        tax,
        shipping,
        total: subtotal + tax + shipping,
        shippingAddress: JSON.stringify({ street: "123 Main St", city: "San Francisco", state: "CA", zip: "94102", country: "USA" }),
        items: { create: items },
      },
    });
  }
  console.log("✅ Sample orders created");
  console.log("\n🎉 Seeding complete!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());

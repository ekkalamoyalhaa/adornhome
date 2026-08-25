# Adorn Home — Full Project Files

Drop these files into your `D:\content-showcase-website` project, replacing existing ones.

---

## File map

```
app/
  globals.css                        ← Adorn Home palette & design tokens
  layout.tsx                         ← Brand name, fonts (Cormorant + Inter)
  page.tsx                           ← Home page
  about/page.tsx                     ← About page
  shop/page.tsx                      ← Shop page with filters
  contact/page.tsx                   ← Contact page (dark charcoal section)

  admin/
    layout.tsx                       ← Admin shell layout (uses sidebar)
    page.tsx                         ← Dashboard overview
    login/page.tsx                   ← Login page (split panel)
    products/page.tsx                ← Products CRUD + Best Seller toggle
    categories/page.tsx              ← Categories CRUD (card + table view)
    orders/page.tsx                  ← Orders list + inline status update
    customers/page.tsx               ← Customers list + create
    testimonials/page.tsx            ← Testimonials CRUD (NEW)

  api/
    auth/login/route.ts              ← POST login / DELETE logout
    products/route.ts                ← GET (bestSeller filter) / POST
    products/[id]/route.ts           ← GET / PATCH / DELETE
    categories/route.ts              ← GET / POST
    categories/[id]/route.ts         ← PATCH / DELETE
    orders/route.ts                  ← GET (admin) / POST
    orders/[id]/route.ts             ← GET / PATCH status
    customers/route.ts               ← GET / POST
    dashboard/route.ts               ← GET stats
    testimonials/route.ts            ← GET (public) / POST (admin)
    testimonials/[id]/route.ts       ← GET / PATCH / DELETE (NEW)

components/
  header.tsx                         ← Adorn diamond wordmark + nav
  hero.tsx                           ← Full-bleed hero
  product-card.tsx                   ← Adorn style: caps + rule + name
  about-section.tsx                  ← Mission + dual images + Roots/Ethos
  featured-products.tsx              ← DB-driven featured grid
  best-sellers.tsx                   ← DB-driven horizontal carousel (NEW)
  category-grid.tsx                  ← DB-driven category cards
  testimonials.tsx                   ← DB-driven testimonial cards (NEW)
  intention-section.tsx              ← Full-bleed diagonal grid overlay (NEW)
  footer.tsx                         ← Footer with newsletter

  admin/
    sidebar.tsx                      ← Adorn branded sidebar + Testimonials link
    ui.tsx                           ← Shared admin components

lib/
  prisma.ts                          ← Prisma client (pg adapter)
  auth.ts                            ← JWT + bcrypt helpers

prisma/
  schema.prisma                      ← Full schema (Testimonial + bestSeller)
  seed.ts                            ← Sample data seeder

middleware.ts                        ← Protects /admin/* routes
.env.example                         ← Copy to .env and fill in values
```

---

## After copying — run migrations

The schema now includes a `Testimonial` model and `bestSeller` field on `Product`.
If you've already run migrations before, run:

```bash
pnpm prisma migrate dev --name add_testimonials_bestseller
pnpm prisma generate
pnpm dev
```

If starting fresh:

```bash
pnpm prisma migrate dev --name init
pnpm prisma generate
pnpm db:seed
pnpm dev
```

---

## Key features added this session

| Feature | Where |
|---------|-------|
| Adorn Home full redesign | All store pages + components |
| Best Sellers carousel | Home page, powered by `bestSeller` toggle in admin |
| Testimonials (DB-driven) | Home + About page, managed in admin |
| The Intention section | Home + About page |
| Admin — Testimonials CRUD | `/admin/testimonials` |
| Admin — Best Seller toggle | `/admin/products` → edit any product |

---

## Admin login

- URL: `http://localhost:3000/admin/login`
- Email: `admin@example.com`
- Password: `admin123`

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Adorn Home — Admin",
  description: "Store management dashboard",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

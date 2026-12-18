import type { Metadata } from "next";
import "../../globals.css";

export const metadata: Metadata = {
  title: "ComicStore — Backoffice",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="pt">
      <body className="min-h-dvh bg-white antialiased">{children}</body>
    </html>
  );
}

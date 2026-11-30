import type { Metadata } from "next";
import { permiteIndexacao, site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: site.nome,
  description: site.descricao,
  robots: permiteIndexacao
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}

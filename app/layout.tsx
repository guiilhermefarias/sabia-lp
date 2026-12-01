import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { copy } from "@/content/copy";
import { permiteIndexacao, site } from "@/content/site";
import { RegistroDeVisita } from "@/components/RegistroDeVisita";
import "./globals.css";

// next/font baixa as fontes no build e serve do próprio site:
// nenhuma requisição externa em tempo de execução.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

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
    <html lang="pt-BR" className={jakarta.variable}>
      <body className="antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:shadow-cartao"
        >
          {copy.acessibilidade.pularParaConteudo}
        </a>
        <RegistroDeVisita />
        {children}
      </body>
    </html>
  );
}

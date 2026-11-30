import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import { copy } from "@/content/copy";
import { permiteIndexacao, site } from "@/content/site";
import "./globals.css";

// next/font baixa as fontes no build e serve do próprio site:
// nenhuma requisição externa em tempo de execução.
const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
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
    <html
      lang="pt-BR"
      className={`${newsreader.variable} ${sourceSans.variable}`}
    >
      <body className="antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:bg-fundo focus:px-4 focus:py-3"
        >
          {copy.acessibilidade.pularParaConteudo}
        </a>
        {children}
      </body>
    </html>
  );
}

import { ComoFunciona } from "@/components/sections/ComoFunciona";
import { Confidencialidade } from "@/components/sections/Confidencialidade";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { OQueE } from "@/components/sections/OQueE";
import { Preco } from "@/components/sections/Preco";
import { Problema } from "@/components/sections/Problema";
import { QuemAconselha } from "@/components/sections/QuemAconselha";
import { Rodape } from "@/components/sections/Rodape";
import { TresCaminhos } from "@/components/sections/TresCaminhos";

// A ordem das seções é a ordem da página. Para reordenar, mova as linhas.
export default function Home() {
  return (
    <>
      <Hero />
      <main id="conteudo">
        <Problema />
        <ComoFunciona />
        <OQueE />
        <Confidencialidade />
        <QuemAconselha />
        <Preco />
        <TresCaminhos />
        <Faq />
      </main>
      <Rodape />
    </>
  );
}

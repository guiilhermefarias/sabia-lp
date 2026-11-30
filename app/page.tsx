import { Faixa } from "@/components/ui/Faixa";
import { copy } from "@/content/copy";
import { ComoFunciona } from "@/components/sections/ComoFunciona";
import { Confidencialidade } from "@/components/sections/Confidencialidade";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { Faq } from "@/components/sections/Faq";
import { Fatos } from "@/components/sections/Fatos";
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
        <Fatos />
        <Problema />
        <Faixa id="faixa-vivencia" texto={copy.faixas.vivencia} />
        <ComoFunciona />
        <OQueE />
        <Confidencialidade />
        <QuemAconselha />
        <Preco />
        <TresCaminhos />
        <Faq />
        <CtaFinal />
      </main>
      <Rodape />
    </>
  );
}

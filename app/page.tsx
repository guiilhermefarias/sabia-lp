import { BlocoLacuna } from "@/components/sections/BlocoLacuna";
import { BlocoMentoria } from "@/components/sections/BlocoMentoria";
import { ComoFunciona } from "@/components/sections/ComoFunciona";
import { Confidencialidade } from "@/components/sections/Confidencialidade";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { OQueE } from "@/components/sections/OQueE";
import { ParaEmpresas } from "@/components/sections/ParaEmpresas";
import { PorQuePessoa } from "@/components/sections/PorQuePessoa";
import { Preco } from "@/components/sections/Preco";
import { Problema } from "@/components/sections/Problema";
import { QuemAconselha } from "@/components/sections/QuemAconselha";
import { VitrineConselheiros } from "@/components/sections/VitrineConselheiros";
import { SecaoPrototipo } from "@/components/sections/SecaoPrototipo";
import { Rodape } from "@/components/sections/Rodape";
import { TresCaminhos } from "@/components/sections/TresCaminhos";

// A ordem das linhas é a ordem da página.
export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <main id="conteudo">
        <BlocoLacuna />
        <VitrineConselheiros />
        <Problema />
        <PorQuePessoa />
        <ComoFunciona />
        <SecaoPrototipo />
        <OQueE />
        <Confidencialidade />
        <QuemAconselha />
        <Preco />
        <BlocoMentoria />
        <ParaEmpresas />
        <TresCaminhos />
        <Faq />
      </main>
      <Rodape />
    </>
  );
}

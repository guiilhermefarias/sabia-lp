import fotoConversa from "@/public/fotos/conversa-janela.jpg";
import { copy } from "@/content/copy";
import { imagens } from "@/content/imagens";
import { Botao } from "@/components/ui/Botao";
import { Foto } from "@/components/ui/Foto";

export function CtaFinal() {
  const { ctaFinal } = copy;
  return (
    <section
      data-secao="cta-final"
      aria-labelledby="cta-final-titulo"
      className="px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <Foto
          arquivo={fotoConversa}
          descricao={imagens.conversaJanela.descricao}
          tamanhos="(min-width: 768px) 45vw, 100vw"
        />
        <div>
          <h2
            id="cta-final-titulo"
            className="font-titulo text-4xl leading-[1.05] font-medium text-balance sm:text-5xl lg:text-6xl"
          >
            {ctaFinal.titulo}
          </h2>
          <p className="text-tinta-suave mt-6 max-w-xl text-xl">
            {ctaFinal.texto}
          </p>
          <div className="mt-10">
            <Botao href="#caminho-demanda">{ctaFinal.cta}</Botao>
          </div>
        </div>
      </div>
    </section>
  );
}

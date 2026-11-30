import { copy } from "@/content/copy";
import { Botao } from "@/components/ui/Botao";

export function CtaFinal() {
  const { ctaFinal } = copy;
  return (
    <section
      data-secao="cta-final"
      aria-labelledby="cta-final-titulo"
      className="px-5 py-20 text-center sm:px-8 md:py-32"
    >
      <h2
        id="cta-final-titulo"
        className="font-titulo mx-auto max-w-4xl text-4xl leading-[1.05] font-medium text-balance sm:text-5xl md:text-7xl"
      >
        {ctaFinal.titulo}
      </h2>
      <p className="text-tinta-suave mx-auto mt-6 max-w-xl text-xl">
        {ctaFinal.texto}
      </p>
      <div className="mt-10">
        <Botao href="#caminho-demanda">{ctaFinal.cta}</Botao>
      </div>
    </section>
  );
}

import { copy } from "@/content/copy";
import { deskResearch } from "@/content/desk-research";
import { valoresCopy } from "@/lib/dados";
import { preencher } from "@/lib/formatar";
import { Secao } from "@/components/ui/Secao";

// Bloco 3: a evidência científica. É declaração grande, não estatística.
// A ressalva metodológica é obrigatória e vem de desk-research.ts.
export function PorQuePessoa() {
  const { porQuePessoa } = copy;
  const estudo = deskResearch.G1;
  return (
    <Secao
      id="por-que-pessoa"
      titulo={porQuePessoa.titulo}
      largura="larga"
      fundo="superficie"
    >
      <figure className="border-ambar max-w-4xl border-l-4 pl-6 md:pl-10">
        <blockquote className="font-titulo text-2xl leading-snug font-medium md:text-4xl md:leading-[1.2]">
          {porQuePessoa.declaracao}
        </blockquote>
        <figcaption className="text-petroleo mt-6 text-lg font-semibold">
          {estudo.fonte}
        </figcaption>
      </figure>

      <div className="mt-12 max-w-2xl space-y-5 text-lg">
        <p>{porQuePessoa.leitura}</p>
        <p className="border-linha bg-fundo border p-5">
          <strong>{copy.fontes.ressalva}</strong> {estudo.ressalva}
        </p>
        <p className="text-tinta-suave">
          {preencher(porQuePessoa.contexto, valoresCopy)}
        </p>
        <p className="font-titulo text-2xl leading-snug font-medium">
          {porQuePessoa.fecho}
        </p>
      </div>
    </Secao>
  );
}

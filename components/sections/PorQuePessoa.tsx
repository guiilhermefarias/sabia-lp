import { copy } from "@/content/copy";
import { deskResearch } from "@/content/desk-research";
import { valoresCopy } from "@/lib/dados";
import { preencher } from "@/lib/formatar";
import { Cartao } from "@/components/ui/Cartao";
import { Secao } from "@/components/ui/Secao";

// Bloco 3: a evidência científica. É declaração grande, não estatística.
// A ressalva metodológica é obrigatória e vem de desk-research.ts.
export function PorQuePessoa() {
  const { porQuePessoa } = copy;
  const estudo = deskResearch.G1;
  const [factual, emocional] = porQuePessoa.comparativo;
  return (
    <Secao id="por-que-pessoa" titulo={porQuePessoa.titulo}>
      <div className="grid gap-5 md:grid-cols-2">
        <Cartao variante="suave">
          <p className="text-petroleo text-sm font-extrabold tracking-widest uppercase">
            {factual.rotulo}
          </p>
          <h3 className="mt-2 text-3xl font-extrabold tracking-tight">
            {factual.titulo}
          </h3>
          <p className="mt-2 text-lg">{factual.texto}</p>
        </Cartao>
        <Cartao variante="escuro">
          <p className="text-ambar-claro text-sm font-extrabold tracking-widest uppercase">
            {emocional.rotulo}
          </p>
          <h3 className="mt-2 text-3xl font-extrabold tracking-tight">
            {emocional.titulo}
          </h3>
          <p className="mt-2 text-lg">{emocional.texto}</p>
        </Cartao>
      </div>

      <Cartao className="mt-5 md:p-12">
        <figure>
          <blockquote className="max-w-4xl text-xl leading-snug font-bold md:text-3xl md:leading-[1.25]">
            {porQuePessoa.declaracao}
          </blockquote>
          <figcaption className="text-petroleo mt-5 font-bold">
            {estudo.fonte}
          </figcaption>
        </figure>
        <p className="text-tinta-suave border-linha mt-6 max-w-3xl border-t pt-5 text-[0.95rem]">
          <strong>{copy.fontes.ressalva}</strong> {estudo.ressalva}
        </p>
      </Cartao>

      <p className="text-tinta-suave mt-8 max-w-3xl">
        {preencher(porQuePessoa.contexto, valoresCopy)}
      </p>
      <p className="mt-6 max-w-3xl text-xl font-bold md:text-2xl">
        {porQuePessoa.fecho}
      </p>
    </Secao>
  );
}

import { copy } from "@/content/copy";
import { deskResearch } from "@/content/desk-research";
import { valoresCopy } from "@/lib/dados";
import { preencher } from "@/lib/formatar";
import { Cartao } from "@/components/ui/Cartao";
import { imagens } from "@/content/imagens";
import { Foto } from "@/components/ui/Foto";
import { Icone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";

// Bloco 3: a evidência científica. É declaração grande, não estatística.
// A ressalva metodológica é obrigatória e vem de desk-research.ts.
export function PorQuePessoa() {
  const { porQuePessoa } = copy;
  const estudo = deskResearch.G1;
  const [factual, emocional] = porQuePessoa.comparativo;
  return (
    <Secao id="por-que-pessoa" titulo={porQuePessoa.titulo} centralizado>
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

      {/* O estudo em destaque: a fonte aparece antes da citação. */}
      <Cartao className="mt-5 md:p-4">
        <figure className="grid gap-6 lg:grid-cols-[0.8fr_1.6fr] lg:gap-4">
          <figcaption className="sobre-escuro bg-petroleo text-fundo flex flex-col rounded-3xl p-3">
            <Foto
              imagem={imagens.estudo}
              proporcao="aspect-[16/10] lg:aspect-auto lg:min-h-48 lg:flex-1"
              tamanhos="(min-width: 1024px) 380px, 100vw"
            />
            <span className="block p-4 md:p-5">
              <span className="bg-white/15 text-ambar-claro inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold">
                <Icone nome="estudo" tamanho={16} />
                {porQuePessoa.seloEstudo}
              </span>
              <span className="mt-4 block text-2xl leading-snug font-extrabold tracking-tight">
                {estudo.fonte}
              </span>
            </span>
          </figcaption>
          <div className="md:p-6">
            <blockquote className="text-xl leading-snug font-bold md:text-[1.7rem] md:leading-[1.3]">
              {porQuePessoa.declaracao}
            </blockquote>
            <p className="text-tinta-suave border-linha mt-6 border-t pt-5 text-[0.95rem]">
              <strong>{copy.fontes.ressalva}</strong> {estudo.ressalva}
            </p>
          </div>
        </figure>
      </Cartao>

      <div className="mt-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <p className="text-2xl leading-snug font-extrabold tracking-tight md:text-3xl">
          {porQuePessoa.fecho}
        </p>
        <p className="bg-superficie text-tinta-suave rounded-3xl p-6 md:p-8">
          {preencher(porQuePessoa.contexto, valoresCopy)}
        </p>
      </div>
    </Secao>
  );
}

import { copy } from "@/content/copy";
import { imagens } from "@/content/imagens";
import { Botao } from "@/components/ui/Botao";
import { Foto } from "@/components/ui/Foto";
import { Secao } from "@/components/ui/Secao";

// Seção corporativa: o caminho de maior prioridade da medição.
export function ParaEmpresas() {
  const { paraEmpresas } = copy;
  return (
    <Secao
      id="para-empresas"
      rotulo={paraEmpresas.rotulo}
      titulo={paraEmpresas.titulo}
      largura="larga"
      fundo="petroleo"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="space-y-5 text-xl">
            {paraEmpresas.paragrafos.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
          <div className="mt-9">
            <Botao href="#caminho-empresa" variante="claro">
              {paraEmpresas.cta}
            </Botao>
          </div>
        </div>
        <Foto
          imagem={imagens.lideranca}
          proporcao="aspect-[16/10]"
          tamanhos="(min-width: 1024px) 45vw, 100vw"
        />
      </div>
    </Secao>
  );
}

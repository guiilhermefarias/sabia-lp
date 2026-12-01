import { copy } from "@/content/copy";
import { imagens } from "@/content/imagens";
import { Botao } from "@/components/ui/Botao";
import { Foto } from "@/components/ui/Foto";
import { Icone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";

// Seção corporativa: o caminho de maior prioridade da medição.
export function ParaEmpresas() {
  const { paraEmpresas } = copy;
  return (
    <Secao
      id="para-empresas"
      rotulo={paraEmpresas.rotulo}
      titulo={paraEmpresas.titulo}
      fundo="petroleo"
    >
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xl">{paraEmpresas.texto}</p>
          <ul className="mt-7 space-y-4">
            {paraEmpresas.pontos.map((ponto) => (
              <li key={ponto} className="flex gap-3 text-lg font-semibold">
                <span className="bg-ambar-claro text-tinta mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
                  <Icone nome="certo" tamanho={16} />
                </span>
                {ponto}
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <Botao href="/participar/empresa?origem=para-empresas" variante="claro">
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

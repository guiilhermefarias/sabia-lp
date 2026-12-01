import { copy } from "@/content/copy";
import { Cartao } from "@/components/ui/Cartao";
import { Icone } from "@/components/ui/Icone";
import { Simbolo } from "@/components/ui/Simbolo";
import { Secao } from "@/components/ui/Secao";

export function OQueE() {
  const { oQueE } = copy;
  return (
    <Secao id="o-que-e" titulo={oQueE.titulo} centralizado>
      <div className="grid gap-5 md:grid-cols-2">
        <Cartao variante="escuro">
          <h3 className="flex items-center gap-3 text-2xl font-extrabold tracking-tight">
            <Simbolo tamanho={36} variante="claro" />
            {oQueE.colunaE}
          </h3>
          <ul className="mt-5 space-y-4">
            {oQueE.e.map((item) => (
              <li key={item} className="flex gap-3 text-lg">
                <span className="bg-ambar-claro text-tinta mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
                  <Icone nome="certo" tamanho={16} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Cartao>
        <Cartao>
          <h3 className="text-2xl font-extrabold tracking-tight">
            {oQueE.colunaNaoE}
          </h3>
          <ul className="mt-5 space-y-4">
            {oQueE.naoE.map((item) => (
              <li key={item} className="flex gap-3 text-lg">
                <span className="bg-superficie text-tinta-suave mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
                  <Icone nome="errado" tamanho={14} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Cartao>
      </div>
    </Secao>
  );
}

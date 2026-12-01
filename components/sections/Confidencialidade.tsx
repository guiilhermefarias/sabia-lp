import { copy } from "@/content/copy";
import { Cartao } from "@/components/ui/Cartao";
import { IconeEmCaixa, type NomeIcone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";

// Um ícone por item, na mesma ordem de copy.confidencialidade.itens.
const icones: NomeIcone[] = ["contrato", "semGravacao", "olho", "lixeira"];

export function Confidencialidade() {
  const { confidencialidade } = copy;
  return (
    <Secao
      id="confidencialidade"
      titulo={confidencialidade.titulo}
      fundo="superficie"
      centralizado
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {confidencialidade.itens.map((item, indice) => (
          <li key={item.titulo}>
            <Cartao className="h-full">
              <IconeEmCaixa nome={icones[indice]} />
              <h3 className="mt-5 text-xl font-extrabold tracking-tight">
                {item.titulo}
              </h3>
              <p className="text-tinta-suave mt-2">{item.texto}</p>
            </Cartao>
          </li>
        ))}
      </ul>
    </Secao>
  );
}

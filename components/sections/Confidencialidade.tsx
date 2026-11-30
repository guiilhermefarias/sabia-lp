import { copy } from "@/content/copy";
import { Secao } from "@/components/ui/Secao";

export function Confidencialidade() {
  const { confidencialidade } = copy;
  return (
    <Secao id="confidencialidade" titulo={confidencialidade.titulo}>
      <ul className="space-y-4 text-lg">
        {confidencialidade.itens.map((item) => (
          <li key={item} className="border-ferrugem border-l-4 pl-5">
            {item}
          </li>
        ))}
      </ul>
    </Secao>
  );
}

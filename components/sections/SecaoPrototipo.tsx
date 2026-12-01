import dynamic from "next/dynamic";
import { prototipo } from "@/content/prototipo";
import { Secao } from "@/components/ui/Secao";

// O protótipo é carregado em um pacote separado, para não pesar no
// primeiro carregamento da página.
const Prototipo = dynamic(() =>
  import("@/components/prototipo/Prototipo").then((modulo) => modulo.Prototipo),
);

export function SecaoPrototipo() {
  return (
    <Secao
      id="prototipo"
      titulo={prototipo.secao.titulo}
      intro={prototipo.secao.intro}
    >
      <Prototipo />
    </Secao>
  );
}

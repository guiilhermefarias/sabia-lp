import Image from "next/image";
import type { Imagem } from "@/content/imagens";

type Props = {
  imagem: Imagem;
  // Proporção do recorte, em classes do Tailwind.
  proporcao: string;
  // Largura ocupada na tela, para o navegador baixar o tamanho certo.
  tamanhos: string;
  // Só a foto do hero carrega com prioridade; as demais, sob demanda.
  prioridade?: boolean;
  // Ponto de interesse do recorte, ex.: "object-top".
  foco?: string;
};

// Foto editorial. O filtro que unifica o tratamento está em globals.css (.foto).
export function Foto({
  imagem,
  proporcao,
  tamanhos,
  prioridade = false,
  foco = "object-center",
}: Props) {
  return (
    <div className={`foto relative overflow-hidden rounded-3xl ${proporcao}`}>
      <Image
        src={imagem.arquivo}
        alt={imagem.descricao}
        fill
        sizes={tamanhos}
        priority={prioridade}
        className={`object-cover ${foco}`}
      />
    </div>
  );
}

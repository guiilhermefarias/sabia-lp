import Image, { type StaticImageData } from "next/image";
import { legendaImagem } from "@/content/imagens";

type Props = {
  arquivo: StaticImageData;
  descricao: string;
  // Proporção do recorte, em classes do Tailwind.
  proporcao?: string;
  // Largura ocupada na tela, para o navegador escolher o tamanho certo.
  tamanhos: string;
  prioridade?: boolean;
  legendaClara?: boolean;
};

// Foto com a legenda obrigatória de imagem ilustrativa.
export function Foto({
  arquivo,
  descricao,
  proporcao = "aspect-[4/3]",
  tamanhos,
  prioridade = false,
  legendaClara = false,
}: Props) {
  return (
    <figure>
      <div className={`relative overflow-hidden ${proporcao}`}>
        <Image
          src={arquivo}
          alt={descricao}
          fill
          sizes={tamanhos}
          priority={prioridade}
          placeholder="blur"
          className="object-cover"
        />
      </div>
      <figcaption
        className={`mt-2 text-sm ${legendaClara ? "text-fundo" : "text-tinta-suave"}`}
      >
        {legendaImagem}
      </figcaption>
    </figure>
  );
}

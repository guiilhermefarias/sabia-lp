import { notFound } from "next/navigation";
import { formularios } from "@/content/formularios";
import { ehCaminho } from "@/lib/esquemas";
import { Botao } from "@/components/ui/Botao";
import { Simbolo } from "@/components/ui/Simbolo";
import { Nav } from "@/components/sections/Nav";
import { Rodape } from "@/components/sections/Rodape";

type Props = { params: Promise<{ caminho: string }> };

export function generateStaticParams() {
  return [{ caminho: "decisao" }, { caminho: "conselheiro" }, { caminho: "empresa" }];
}

// Página mostrada depois do envio de cada formulário.
export default async function Obrigado({ params }: Props) {
  const { caminho } = await params;
  if (!ehCaminho(caminho)) notFound();
  const { obrigado } = formularios[caminho];
  return (
    <>
      <Nav />
      <main id="conteudo" className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Simbolo tamanho={72} />
          </div>
          <h1 className="mt-6 text-[2rem] leading-[1.12] font-extrabold tracking-tight text-balance md:text-5xl">
            {obrigado.titulo}
          </h1>
          <p className="text-tinta-suave mt-5 text-xl">{obrigado.texto}</p>
          <div className="mt-10 flex justify-center">
            <Botao href="/" variante="contorno">
              {formularios.comum.voltar}
            </Botao>
          </div>
        </div>
      </main>
      <Rodape />
    </>
  );
}

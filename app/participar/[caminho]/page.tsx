import { notFound } from "next/navigation";
import { formularios } from "@/content/formularios";
import { ehCaminho } from "@/lib/esquemas";
import { Formulario } from "@/components/formulario/Formulario";
import { Nav } from "@/components/sections/Nav";
import { Rodape } from "@/components/sections/Rodape";

type Props = { params: Promise<{ caminho: string }> };

export function generateStaticParams() {
  return [{ caminho: "decisao" }, { caminho: "conselheiro" }, { caminho: "empresa" }];
}

// Página de cada formulário: /participar/decisao, /conselheiro e /empresa.
// O "?origem=" na URL diz de qual botão a pessoa veio (lido pelo formulário).
export default async function Participar({ params }: Props) {
  const { caminho } = await params;
  if (!ehCaminho(caminho)) notFound();
  const config = formularios[caminho];
  return (
    <>
      <Nav />
      <main id="conteudo" className="px-5 py-12 sm:px-8 md:py-20">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-[2rem] leading-[1.12] font-extrabold tracking-tight text-balance md:text-5xl">
            {config.titulo}
          </h1>
          <p className="text-tinta-suave mt-4 text-xl">{config.intro}</p>
          <div className="shadow-cartao mt-10 rounded-3xl bg-white p-6 md:p-10">
            <Formulario caminho={caminho} />
          </div>
        </div>
      </main>
      <Rodape />
    </>
  );
}

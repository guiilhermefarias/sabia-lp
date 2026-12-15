import type { Metadata } from "next";
import Link from "next/link";
import { exclusao } from "@/content/exclusao";
import { site } from "@/content/site";
import { preencher } from "@/lib/formatar";
import { FormularioExclusao } from "@/components/formulario/FormularioExclusao";
import { Nav } from "@/components/sections/Nav";
import { Rodape } from "@/components/sections/Rodape";

export const metadata: Metadata = {
  title: `${exclusao.titulo} | ${site.nome}`,
};

// Pedido de exclusão de dados. O pedido é registrado e conferido por uma
// pessoa do grupo: nada é apagado automaticamente.
export default function ExcluirDados() {
  const prazo = site.privacidade.prazoRespostaDias;
  return (
    <>
      <Nav />
      <main id="conteudo" className="px-5 py-12 sm:px-8 md:py-20">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-[2rem] leading-[1.12] font-extrabold tracking-tight text-balance md:text-5xl">
            {exclusao.titulo}
          </h1>
          <p className="text-tinta-suave mt-4 text-xl">{exclusao.intro}</p>
          <p className="bg-petroleo-claro text-petroleo-escuro mt-6 rounded-2xl p-5 text-lg font-semibold">
            {exclusao.conferencia}
          </p>
          <div className="shadow-cartao mt-8 rounded-3xl bg-white p-6 md:p-10">
            <FormularioExclusao />
          </div>
          <p className="mt-6 text-lg">
            {prazo === null
              ? exclusao.prazoPendente
              : preencher(exclusao.prazo, { prazo })}
          </p>
          <p className="mt-2">
            <Link
              href="/privacidade"
              className="text-petroleo inline-flex min-h-[44px] items-center font-bold underline"
            >
              {exclusao.linkPrivacidade}
            </Link>
          </p>
        </div>
      </main>
      <Rodape />
    </>
  );
}

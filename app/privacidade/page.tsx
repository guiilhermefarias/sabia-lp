import type { Metadata } from "next";
import { formularios, type Campo, type CaminhoId } from "@/content/formularios";
import { privacidade } from "@/content/privacidade";
import { site } from "@/content/site";
import { valoresCopy } from "@/lib/dados";
import { preencher } from "@/lib/formatar";
import { Nav } from "@/components/sections/Nav";
import { Rodape } from "@/components/sections/Rodape";

export const metadata: Metadata = {
  title: `${privacidade.titulo} | ${site.nome}`,
};

const caminhos: CaminhoId[] = ["decisao", "conselheiro", "empresa"];

const h2 = "text-2xl font-extrabold tracking-tight md:text-3xl";

// Aviso de privacidade. O texto vem de content/privacidade.ts e as tabelas
// são montadas a partir dos próprios formulários.
export default function Privacidade() {
  const { responsaveis, dados } = privacidade;
  return (
    <>
      <Nav />
      <main id="conteudo" className="px-5 py-12 sm:px-8 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-[2rem] leading-[1.12] font-extrabold tracking-tight text-balance md:text-5xl">
            {privacidade.titulo}
          </h1>
          <p className="text-tinta-suave mt-4 text-xl">{privacidade.intro}</p>

          <section aria-labelledby="responsaveis" className="mt-14">
            <h2 id="responsaveis" className={h2}>
              {responsaveis.titulo}
            </h2>
            <p className="mt-4 text-lg">{responsaveis.texto}</p>
            <ul className="mt-3 list-disc space-y-1 pl-6 text-lg font-semibold">
              {responsaveis.nomes.map((nome) => (
                <li key={nome}>{nome}</li>
              ))}
            </ul>
            <p className="mt-4 text-lg">{site.vinculoAcademico}</p>
            <p className="bg-petroleo-claro text-petroleo-escuro mt-4 rounded-2xl p-5 text-lg font-semibold">
              {responsaveis.semEmpresa}
            </p>
            <p className="mt-4 text-lg">
              {site.emailEncarregado ? (
                <>
                  {responsaveis.contato}{" "}
                  <a
                    href={`mailto:${site.emailEncarregado}`}
                    className="text-petroleo font-bold underline"
                  >
                    {site.emailEncarregado}
                  </a>
                  .
                </>
              ) : (
                responsaveis.contatoPendente
              )}
            </p>
          </section>

          <section aria-labelledby="dados" className="mt-14">
            <h2 id="dados" className={h2}>
              {dados.titulo}
            </h2>
            <p className="mt-4 text-lg">{dados.texto}</p>

            {caminhos.map((caminho) => (
              <TabelaDeCampos key={caminho} caminho={caminho} />
            ))}

            <h3 className="mt-10 text-xl font-extrabold">
              {dados.automaticos.titulo}
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-lg">
              {dados.automaticos.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-lg">{dados.automaticos.ip}</p>
          </section>
        </div>
      </main>
      <Rodape />
    </>
  );
}

function TabelaDeCampos({ caminho }: { caminho: CaminhoId }) {
  const { dados } = privacidade;
  const campos = formularios[caminho].campos as readonly Campo[];
  const linhas = [
    ...campos.map((campo) => ({
      campo: preencher(campo.rotulo, valoresCopy),
      // Caixas de marcar nunca são obrigatórias.
      obrigatorio: campo.tipo !== "caixa" && campo.obrigatorio === true,
    })),
    { campo: dados.consentimento, obrigatorio: true },
  ];
  return (
    <div className="shadow-cartao mt-8 overflow-hidden rounded-3xl bg-white">
      <table className="w-full text-left">
        <caption className="bg-petroleo px-5 py-4 text-left text-lg font-extrabold text-white">
          {dados.formularios[caminho]}
        </caption>
        <thead>
          <tr className="border-linha border-b">
            <th scope="col" className="px-5 py-3 font-bold">
              {dados.colunas.campo}
            </th>
            <th scope="col" className="px-5 py-3 font-bold">
              {dados.colunas.preenchimento}
            </th>
          </tr>
        </thead>
        <tbody>
          {linhas.map((linha) => (
            <tr key={linha.campo} className="border-linha border-b last:border-0">
              <td className="px-5 py-3">{linha.campo}</td>
              <td className="text-tinta-suave px-5 py-3 whitespace-nowrap">
                {linha.obrigatorio ? dados.obrigatorio : dados.opcional}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

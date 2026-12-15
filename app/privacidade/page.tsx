import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { formularios, type Campo, type CaminhoId } from "@/content/formularios";
import { privacidade } from "@/content/privacidade";
import { site } from "@/content/site";
import { valoresCopy } from "@/lib/dados";
import { esquemaExclusao, esquemas } from "@/lib/esquemas";
import { preencher } from "@/lib/formatar";
import { Nav } from "@/components/sections/Nav";
import { Rodape } from "@/components/sections/Rodape";

export const metadata: Metadata = {
  title: `${privacidade.titulo} | ${site.nome}`,
};

const caminhos: CaminhoId[] = ["decisao", "conselheiro", "empresa"];
const lista = "mt-3 list-disc space-y-2 pl-6 text-lg";
const destaque =
  "bg-petroleo-claro text-petroleo-escuro mt-4 rounded-2xl p-5 text-lg font-semibold";
const link = "text-petroleo font-bold underline";

type Linha = { campo: string; preenchimento: string };

// Monta as linhas da tabela a partir das regras de validação reais: cada
// chave do esquema é um dado gravado. O nome legível vem do formulário.
function linhasDoEsquema(
  formato: Record<string, { safeParse: (valor: unknown) => { success: boolean } }>,
  campos: readonly Campo[],
): Linha[] {
  const { dados } = privacidade;
  return Object.entries(formato).map(([nome, regra]) => {
    if (nome === "consentimento") {
      return { campo: dados.consentimento, preenchimento: dados.obrigatorio };
    }
    const campo = campos.find((c) => c.nome === nome);
    const rotulo = campo ? preencher(campo.rotulo, valoresCopy) : nome;
    if (campo?.tipo === "caixa") {
      return { campo: rotulo, preenchimento: dados.marcar };
    }
    // Opcional = a regra aceita o campo vazio.
    const opcional = regra.safeParse(undefined).success;
    return {
      campo: rotulo,
      preenchimento: opcional ? dados.opcional : dados.obrigatorio,
    };
  });
}

// Aviso de privacidade. O texto vem de content/privacidade.ts.
export default function Privacidade() {
  const p = privacidade;
  const cfg = site.privacidade;
  const email = site.emailEncarregado;
  const linkEmail = email ? (
    <a href={`mailto:${email}`} className={link}>
      {email}
    </a>
  ) : null;

  return (
    <>
      <Nav />
      <main id="conteudo" className="px-5 py-12 sm:px-8 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-[2rem] leading-[1.12] font-extrabold tracking-tight text-balance md:text-5xl">
            {p.titulo}
          </h1>
          <p className="text-tinta-suave mt-4 text-xl">{p.intro}</p>

          <Bloco id="responsaveis" titulo={p.responsaveis.titulo}>
            <p className="mt-4 text-lg">{p.responsaveis.texto}</p>
            <ul className={`${lista} font-semibold`}>
              {p.responsaveis.nomes.map((nome) => (
                <li key={nome}>{nome}</li>
              ))}
            </ul>
            <p className="mt-4 text-lg">{site.vinculoAcademico}</p>
            <p className={destaque}>{p.responsaveis.semEmpresa}</p>
            <p className="mt-4 text-lg">
              {linkEmail ? (
                <>
                  {p.responsaveis.contato} {linkEmail}.
                </>
              ) : (
                p.responsaveis.contatoPendente
              )}
            </p>
          </Bloco>

          <Bloco id="dados" titulo={p.dados.titulo}>
            <p className="mt-4 text-lg">{p.dados.texto}</p>
            {caminhos.map((caminho) => (
              <Tabela
                key={caminho}
                titulo={p.dados.formularios[caminho]}
                linhas={linhasDoEsquema(
                  esquemas[caminho].shape,
                  formularios[caminho].campos,
                )}
              />
            ))}
            <Tabela
              titulo={p.dados.formularios.exclusao}
              linhas={linhasDoEsquema(esquemaExclusao.shape, [
                { tipo: "email", nome: "email", rotulo: p.dados.emailExclusao },
              ])}
            />
            <h3 className="mt-10 text-xl font-extrabold">
              {p.dados.automaticos.titulo}
            </h3>
            <ul className={lista}>
              {p.dados.automaticos.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-lg">
              {preencher(p.dados.automaticos.ip, { horas: cfg.horasCodigoIp })}
            </p>
            <p className="mt-4 text-lg">{p.dados.automaticos.semCookies}</p>
          </Bloco>

          <Bloco id="finalidade" titulo={p.finalidade.titulo}>
            <ul className={lista}>
              {p.finalidade.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-lg">{p.finalidade.nadaAlem}</p>
            <p className={destaque}>{p.finalidade.naoFazemos}</p>
          </Bloco>

          <Bloco id="base-legal" titulo={p.baseLegal.titulo}>
            <p className="mt-4 text-lg">{p.baseLegal.texto}</p>
          </Bloco>

          <Bloco id="onde" titulo={p.onde.titulo}>
            <p className="mt-4 text-lg">{p.onde.texto}</p>
            <ul className={lista}>
              {p.onde.operadores.map((operador) => (
                <li key={operador.nome}>
                  <strong>{operador.nome}.</strong>{" "}
                  {preencher(operador.texto, { regiaoBanco: cfg.regiaoBanco })}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-lg">{p.onde.transferencia}</p>
            <p className="mt-4 text-lg">{p.onde.semEmail}</p>
          </Bloco>

          <Bloco id="retencao" titulo={p.retencao.titulo}>
            <p className="mt-4 text-lg">
              {cfg.retencao === null
                ? p.retencao.pendente
                : preencher(p.retencao.texto, { retencao: cfg.retencao })}
            </p>
            <p className="mt-4 text-lg">{p.retencao.antes}</p>
          </Bloco>

          <Bloco id="direitos" titulo={p.direitos.titulo}>
            <p className="mt-4 text-lg">{p.direitos.texto}</p>
            <ul className={lista}>
              {p.direitos.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Bloco>

          <Bloco id="como-exercer" titulo={p.comoExercer.titulo}>
            <p className="mt-4 text-lg">
              {p.comoExercer.excluir}{" "}
              <Link href="/excluir-dados?origem=privacidade" className={link}>
                {p.comoExercer.linkExcluir}
              </Link>
              .
            </p>
            <p className="mt-4 text-lg">
              {linkEmail ? (
                <>
                  {p.comoExercer.email} {linkEmail}.
                </>
              ) : (
                p.comoExercer.emailPendente
              )}
            </p>
            <p className="mt-4 text-lg">
              {cfg.prazoRespostaDias === null
                ? p.comoExercer.prazoPendente
                : preencher(p.comoExercer.prazo, { prazo: cfg.prazoRespostaDias })}{" "}
              {p.comoExercer.conferencia}
            </p>
          </Bloco>

          <Bloco id="automatizada" titulo={p.automatizada.titulo}>
            <p className="mt-4 text-lg">{p.automatizada.texto}</p>
          </Bloco>

          <Bloco id="menores" titulo={p.menores.titulo}>
            <p className="mt-4 text-lg">{p.menores.texto}</p>
          </Bloco>

          <p className="text-tinta-suave border-linha mt-14 border-t pt-6">
            {preencher(p.atualizacao, { data: cfg.atualizadoEm })}
          </p>
        </div>
      </main>
      <Rodape />
    </>
  );
}

function Bloco({
  id,
  titulo,
  children,
}: {
  id: string;
  titulo: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-14">
      <h2 id={id} className="text-2xl font-extrabold tracking-tight md:text-3xl">
        {titulo}
      </h2>
      {children}
    </section>
  );
}

function Tabela({ titulo, linhas }: { titulo: string; linhas: Linha[] }) {
  const { colunas } = privacidade.dados;
  return (
    <div className="shadow-cartao mt-8 overflow-hidden rounded-3xl bg-white">
      <table className="w-full text-left">
        <caption className="bg-petroleo px-5 py-4 text-left text-lg font-extrabold text-white">
          {titulo}
        </caption>
        <thead>
          <tr className="border-linha border-b">
            <th scope="col" className="px-5 py-3 font-bold">
              {colunas.campo}
            </th>
            <th scope="col" className="px-5 py-3 font-bold">
              {colunas.preenchimento}
            </th>
          </tr>
        </thead>
        <tbody>
          {linhas.map((linha) => (
            <tr key={linha.campo} className="border-linha border-b last:border-0">
              <td className="px-5 py-3">{linha.campo}</td>
              <td className="text-tinta-suave px-5 py-3">{linha.preenchimento}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

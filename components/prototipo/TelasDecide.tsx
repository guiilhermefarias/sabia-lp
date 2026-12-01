"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { imagens } from "@/content/imagens";
import { prototipo } from "@/content/prototipo";
import { valoresCopy } from "@/lib/dados";
import { preencher } from "@/lib/formatar";
import { Icone } from "@/components/ui/Icone";
import {
  cenarioDaCategoria,
  identificarCategoria,
  temaReconhecido,
} from "@/components/prototipo/categoria";
import {
  BotaoTela,
  Caixa,
  Opcao,
  Retrato,
  TituloTela,
} from "@/components/prototipo/pecas";

const t = prototipo.decide;

type Props = {
  passo: number;
  avancar: () => void;
  reiniciar: () => void;
  aoClicarCta: () => void;
};

// As seis telas de quem decide. O que a pessoa escolhe em uma tela
// (conselheiro, horário) aparece nas seguintes.
export function TelasDecide({ passo, avancar, reiniciar, aoClicarCta }: Props) {
  // O que a pessoa escreveu e escolheu fica aqui, para valer em todas as telas.
  const [texto, setTexto] = useState<string>(t.descrever.exemplo);
  // Enquanto a pessoa não troca à mão, a categoria acompanha o texto.
  const [escolhaManual, setEscolhaManual] = useState<string | null>(null);
  const [escolhido, setEscolhido] = useState(0);

  const categoria = escolhaManual ?? identificarCategoria(texto);
  const cenario = prototipo.cenarios[cenarioDaCategoria(categoria)];
  const conselheiro =
    prototipo.conselheiros[cenario.indicacoes[escolhido].conselheiro];

  switch (passo) {
    case 0:
      return (
        <Descrever
          texto={texto}
          aoEscrever={setTexto}
          categoria={categoria}
          aoTrocarCategoria={setEscolhaManual}
          avancar={() => {
            setEscolhido(0);
            avancar();
          }}
        />
      );
    case 1:
      return <Curadoria procurando={cenario.procurando} avancar={avancar} />;
    case 2:
      return (
        <Indicacoes
          indicacoes={cenario.indicacoes}
          mostrarAviso={!temaReconhecido(categoria)}
          aoEscolher={(indice) => {
            setEscolhido(indice);
            avancar();
          }}
        />
      );
    case 3:
      return <Agendar nome={conselheiro.nome} avancar={avancar} />;
    case 4:
      return (
        <Sessao
          nome={conselheiro.nome}
          retrato={imagens[conselheiro.retrato]}
          roteiro={cenario.roteiro}
          avancar={avancar}
        />
      );
    default:
      return (
        <Depois
          resumo={cenario.resumo}
          reiniciar={reiniciar}
          aoClicarCta={aoClicarCta}
        />
      );
  }
}

function Descrever({
  texto,
  aoEscrever,
  categoria,
  aoTrocarCategoria,
  avancar,
}: {
  texto: string;
  aoEscrever: (texto: string) => void;
  categoria: string;
  aoTrocarCategoria: (categoria: string) => void;
  avancar: () => void;
}) {
  const d = t.descrever;
  const idTexto = useId();
  const idCategoria = useId();
  const [urgencia, setUrgencia] = useState<string>(d.urgencias[0]);
  const [trocando, setTrocando] = useState(false);
  return (
    <div>
      <TituloTela ajuda={d.ajuda}>{d.titulo}</TituloTela>
      <label htmlFor={idTexto} className="mb-1 block text-sm font-bold">
        {d.rotuloTexto}
      </label>
      <textarea
        id={idTexto}
        value={texto}
        onChange={(evento) => aoEscrever(evento.target.value)}
        rows={7}
        className="border-linha focus:border-petroleo w-full rounded-2xl border-2 bg-white p-3"
      />

      <div className="bg-petroleo-claro mt-3 flex items-center justify-between gap-3 rounded-2xl px-4 py-2">
        <p aria-live="polite" className="leading-snug">
          <span className="text-petroleo block text-sm font-bold">
            {d.rotuloCategoria}
          </span>
          <span className="font-extrabold">{categoria}</span>
        </p>
        <button
          type="button"
          aria-expanded={trocando}
          onClick={() => setTrocando((aberto) => !aberto)}
          className="text-petroleo min-h-[44px] px-2 font-bold underline underline-offset-4"
        >
          {d.trocarCategoria}
        </button>
      </div>
      {trocando ? (
        <>
          <label htmlFor={idCategoria} className="sr-only">
            {d.rotuloTrocar}
          </label>
          <select
            id={idCategoria}
            value={categoria}
            onChange={(evento) => aoTrocarCategoria(evento.target.value)}
            className="border-linha mt-2 min-h-[48px] w-full rounded-2xl border-2 bg-white px-3"
          >
            {d.categorias.map((opcao) => (
              <option key={opcao.nome}>{opcao.nome}</option>
            ))}
          </select>
        </>
      ) : null}

      <p className="mt-4 mb-2 text-sm font-bold">{d.rotuloUrgencia}</p>
      <div className="flex flex-wrap gap-2">
        {d.urgencias.map((opcao) => (
          <Opcao
            key={opcao}
            marcada={urgencia === opcao}
            onClick={() => setUrgencia(opcao)}
          >
            {opcao}
          </Opcao>
        ))}
      </div>
      <div className="mt-6">
        <BotaoTela onClick={avancar}>{d.avancar}</BotaoTela>
      </div>
    </div>
  );
}

// As etapas aparecem uma a uma, em cerca de 3,5 segundos. Quem prefere
// menos movimento vê todas de uma vez e avança quando quiser.
function Curadoria({
  procurando,
  avancar,
}: {
  procurando: string;
  avancar: () => void;
}) {
  const c = t.curadoria;
  const etapas = [c.etapaLendo, procurando, ...c.etapasFinais];
  const total = etapas.length;
  const [feitas, setFeitas] = useState(0);

  useEffect(() => {
    const semAnimacao = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (semAnimacao) {
      setFeitas(total);
      return;
    }
    const relogio = window.setInterval(() => {
      setFeitas((atual) => Math.min(total, atual + 1));
    }, 850);
    return () => window.clearInterval(relogio);
  }, [total]);

  const pronto = feitas >= total;
  return (
    <div>
      <TituloTela ajuda={c.ajuda}>{c.titulo}</TituloTela>
      <ol className="space-y-3">
        {etapas.map((etapa, indice) => {
          const feita = indice < feitas;
          const atual = indice === feitas;
          return (
            <li
              key={etapa}
              className={`flex items-start gap-3 rounded-2xl p-3 ${
                feita ? "bg-petroleo-claro" : atual ? "bg-superficie" : "opacity-40"
              }`}
            >
              <span
                className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                  feita ? "bg-petroleo text-white" : "border-linha border-2 bg-white"
                }`}
              >
                {feita ? <Icone nome="certo" tamanho={16} /> : null}
              </span>
              <span className={feita || atual ? "font-semibold" : ""}>{etapa}</span>
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className="mt-4 min-h-7 font-bold">
        {pronto ? c.pronto : ""}
      </p>
      <div className="mt-3">
        <BotaoTela onClick={avancar} variante={pronto ? "primario" : "contorno"}>
          {pronto ? c.avancar : c.pular}
        </BotaoTela>
      </div>
    </div>
  );
}

type Indicacao = {
  conselheiro: keyof typeof prototipo.conselheiros;
  porQue: string;
};

function Indicacoes({
  indicacoes,
  mostrarAviso,
  aoEscolher,
}: {
  indicacoes: readonly Indicacao[];
  mostrarAviso: boolean;
  aoEscolher: (indice: number) => void;
}) {
  const i = t.indicacoes;
  return (
    <div>
      <TituloTela ajuda={i.ajuda}>{i.titulo}</TituloTela>
      {mostrarAviso ? (
        <p className="bg-superficie mb-4 rounded-2xl p-3 text-sm font-semibold">
          {i.avisoExemplo}
        </p>
      ) : null}
      <div className="space-y-5">
        {indicacoes.map((indicacao, indice) => {
          const conselheiro = prototipo.conselheiros[indicacao.conselheiro];
          return (
            <article
              key={indicacao.conselheiro}
              className="border-linha rounded-3xl border-2 bg-white p-4"
            >
              <div className="flex items-center gap-4">
                <Retrato
                  imagem={imagens[conselheiro.retrato]}
                  className="w-28 shrink-0"
                />
                <div>
                  <h4 className="text-xl leading-tight font-extrabold">
                    {conselheiro.nome}
                  </h4>
                  <p className="text-tinta-suave text-sm font-semibold">
                    ({prototipo.nomeFicticio})
                  </p>
                </div>
              </div>
              <p className="mt-3 leading-snug">{conselheiro.trajetoria}</p>
              <div className="mt-4">
                <Caixa titulo={i.porQue} destaque>
                  <p className="leading-snug">{indicacao.porQue}</p>
                </Caixa>
              </div>
              <div className="mt-4">
                <BotaoTela onClick={() => aoEscolher(indice)}>
                  {preencher(i.escolher, { nome: conselheiro.nome })}
                </BotaoTela>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function Agendar({ nome, avancar }: { nome: string; avancar: () => void }) {
  const a = t.agendar;
  const [horario, setHorario] = useState<string | null>(null);
  return (
    <div>
      <TituloTela ajuda={a.ajuda}>{preencher(a.titulo, { nome })}</TituloTela>
      <div className="space-y-4">
        {a.dias.map((dia) => (
          <div key={dia.dia}>
            <p className="mb-2 text-sm font-bold">{dia.dia}</p>
            <div className="flex flex-wrap gap-2">
              {dia.horarios.map((hora) => {
                const chave = `${dia.dia} ${hora}`;
                return (
                  <Opcao
                    key={chave}
                    marcada={horario === chave}
                    onClick={() => setHorario(chave)}
                  >
                    {hora}
                  </Opcao>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5">
        <Caixa titulo={a.rotuloValor}>
          <p className="text-petroleo text-2xl font-extrabold tracking-tight">
            {preencher(a.valor, valoresCopy)}
          </p>
          <p className="mt-1 text-sm leading-snug">{a.garantia}</p>
        </Caixa>
      </div>
      <div className="mt-5">
        <BotaoTela onClick={avancar} desativado={horario === null}>
          {a.avancar}
        </BotaoTela>
      </div>
    </div>
  );
}

function Sessao({
  nome,
  retrato,
  roteiro,
  avancar,
}: {
  nome: string;
  retrato: (typeof imagens)[keyof typeof imagens];
  roteiro: readonly string[];
  avancar: () => void;
}) {
  const s = t.sessao;
  const idNotas = useId();
  return (
    <div>
      <TituloTela>{preencher(s.titulo, { nome })}</TituloTela>
      {/* Sala de vídeo de mentira: o retrato faz o papel da câmera. */}
      <div className="bg-tinta relative overflow-hidden rounded-3xl p-2">
        <Retrato imagem={retrato} tamanhos="360px" />
        <p className="bg-tinta/80 absolute top-4 left-4 rounded-full px-3 py-1 text-sm font-bold text-white">
          <span className="sr-only">{s.rotuloCronometro}: </span>
          {s.cronometro}
        </p>
        <p className="bg-petroleo absolute top-4 right-4 flex h-16 w-14 items-center justify-center rounded-xl text-xs font-bold text-white">
          {s.voce}
        </p>
      </div>
      <p className="bg-petroleo mt-3 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-white">
        <Icone nome="semGravacao" tamanho={18} />
        {s.confidencial}
      </p>
      <div className="mt-4">
        <Caixa titulo={s.roteiroTitulo}>
          <ol className="list-decimal space-y-1.5 pl-5 leading-snug">
            {roteiro.map((pergunta) => (
              <li key={pergunta}>{pergunta}</li>
            ))}
          </ol>
        </Caixa>
      </div>
      <label htmlFor={idNotas} className="mt-4 mb-1 block text-sm font-bold">
        {s.rotuloNotas}
      </label>
      <textarea
        id={idNotas}
        rows={3}
        className="border-linha focus:border-petroleo w-full rounded-2xl border-2 bg-white p-3"
      />
      <div className="mt-4">
        <BotaoTela onClick={avancar}>{s.avancar}</BotaoTela>
      </div>
    </div>
  );
}

function Depois({
  resumo,
  reiniciar,
  aoClicarCta,
}: {
  resumo: readonly string[];
  reiniciar: () => void;
  aoClicarCta: () => void;
}) {
  const d = t.depois;
  const [aderencia, setAderencia] = useState<string | null>(null);
  const [salvo, setSalvo] = useState(false);
  const escolhida = d.opcoes.find((opcao) => opcao.id === aderencia);
  return (
    <div>
      <TituloTela ajuda={d.ajuda}>{d.titulo}</TituloTela>
      <div className="flex flex-wrap gap-2">
        {d.opcoes.map((opcao) => (
          <Opcao
            key={opcao.id}
            marcada={aderencia === opcao.id}
            onClick={() => setAderencia(opcao.id)}
          >
            {opcao.texto}
          </Opcao>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 min-h-7 font-semibold">
        {escolhida ? escolhida.retorno : ""}
      </p>
      <div className="mt-3">
        <Caixa titulo={d.resumoTitulo}>
          <ul className="list-disc space-y-1.5 pl-5 leading-snug">
            {resumo.map((linha) => (
              <li key={linha}>{linha}</li>
            ))}
          </ul>
        </Caixa>
      </div>
      <div className="mt-4 grid gap-2">
        <BotaoTela
          variante="contorno"
          onClick={() => setSalvo(true)}
          desativado={salvo}
        >
          {salvo ? d.salvo : d.salvar}
        </BotaoTela>
        <BotaoTela variante="texto" onClick={reiniciar}>
          {d.novaSessao}
        </BotaoTela>
      </div>
      {/* O ponto de maior intenção da página: leva ao cadastro de verdade. */}
      <div className="sobre-escuro bg-petroleo text-fundo mt-5 rounded-3xl p-5">
        <p className="text-xl leading-tight font-extrabold">{d.ctaTitulo}</p>
        <Link
          href="/participar/decisao?origem=prototipo"
          onClick={aoClicarCta}
          className="bg-ambar-claro text-tinta mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-5 font-bold hover:bg-white"
        >
          {d.cta}
        </Link>
      </div>
    </div>
  );
}

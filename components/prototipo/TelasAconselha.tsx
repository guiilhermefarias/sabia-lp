"use client";

import Link from "next/link";
import { useState } from "react";
import { prototipo } from "@/content/prototipo";
import { valoresCopy } from "@/lib/dados";
import { preencher } from "@/lib/formatar";
import { IconeEmCaixa, type NomeIcone } from "@/components/ui/Icone";
import {
  BotaoTela,
  Caixa,
  Opcao,
  TituloTela,
} from "@/components/prototipo/pecas";

const t = prototipo.aconselha;

type Props = {
  passo: number;
  avancar: () => void;
  aoClicarCta: () => void;
};

// As três telas de quem aconselha.
export function TelasAconselha({ passo, avancar, aoClicarCta }: Props) {
  switch (passo) {
    case 0:
      return <Convite avancar={avancar} />;
    case 1:
      return <Aceitar avancar={avancar} />;
    default:
      return <Depois aoClicarCta={aoClicarCta} />;
  }
}

function Convite({ avancar }: { avancar: () => void }) {
  const c = t.convite;
  return (
    <div>
      <TituloTela ajuda={c.ajuda}>{c.titulo}</TituloTela>
      <div className="space-y-3">
        <Caixa titulo={c.casoTitulo}>
          <p className="leading-snug">{c.caso}</p>
        </Caixa>
        <Caixa titulo={c.porQueTitulo} destaque>
          <p className="leading-snug">{c.porQue}</p>
        </Caixa>
      </div>
      <div className="mt-5">
        <BotaoTela onClick={avancar}>{c.avancar}</BotaoTela>
      </div>
    </div>
  );
}

function Aceitar({ avancar }: { avancar: () => void }) {
  const a = t.aceitar;
  const [horario, setHorario] = useState<string | null>(null);
  const [recusado, setRecusado] = useState(false);
  return (
    <div>
      <TituloTela ajuda={a.ajuda}>{a.titulo}</TituloTela>
      <p className="mb-2 text-sm font-bold">{a.rotuloHorarios}</p>
      <div className="flex flex-col gap-2">
        {a.horarios.map((opcao) => (
          <Opcao
            key={opcao}
            marcada={horario === opcao}
            onClick={() => {
              setHorario(opcao);
              setRecusado(false);
            }}
          >
            {opcao}
          </Opcao>
        ))}
      </div>
      <div className="mt-5">
        <Caixa titulo={a.repasseTitulo} destaque>
          <p className="leading-snug font-semibold">
            {preencher(a.repasse, valoresCopy)}
          </p>
        </Caixa>
      </div>
      <div className="mt-5 grid gap-2">
        <BotaoTela onClick={avancar} desativado={horario === null}>
          {a.aceitar}
        </BotaoTela>
        <BotaoTela
          variante="texto"
          onClick={() => {
            setRecusado(true);
            setHorario(null);
          }}
        >
          {a.recusar}
        </BotaoTela>
      </div>
      <p aria-live="polite" className="mt-2 min-h-7 text-sm font-semibold">
        {recusado ? a.recusado : ""}
      </p>
    </div>
  );
}

// Um ícone por item, na mesma ordem de prototipo.aconselha.depois.itens.
const icones: NomeIcone[] = ["estrela", "selo", "certo"];

function Depois({ aoClicarCta }: { aoClicarCta: () => void }) {
  const d = t.depois;
  return (
    <div>
      <TituloTela ajuda={d.ajuda}>{d.titulo}</TituloTela>
      <ul className="space-y-3">
        {d.itens.map((item, indice) => (
          <li
            key={item.titulo}
            className="bg-superficie flex items-center gap-4 rounded-2xl p-4"
          >
            <IconeEmCaixa nome={icones[indice]} />
            <div>
              <p className="font-extrabold">{item.titulo}</p>
              <p className="text-sm leading-snug">
                {preencher(item.texto, valoresCopy)}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className="sobre-escuro bg-petroleo text-fundo mt-5 rounded-3xl p-5">
        <p className="text-xl leading-tight font-extrabold">{d.ctaTitulo}</p>
        <Link
          href="/participar/conselheiro?origem=prototipo"
          onClick={aoClicarCta}
          className="bg-ambar-claro text-tinta mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-5 font-bold hover:bg-white"
        >
          {d.cta}
        </Link>
      </div>
    </div>
  );
}

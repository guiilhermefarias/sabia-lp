import Link from "next/link";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { Botao } from "@/components/ui/Botao";
import { Simbolo } from "@/components/ui/Simbolo";

const link =
  "hover:bg-petroleo-claro inline-flex min-h-[44px] items-center rounded-full px-4 font-semibold transition-colors";

// Barra fixa no topo, como em qualquer site de produto.
export function Nav() {
  const { nav } = copy;
  return (
    <div className="bg-fundo border-linha sticky top-0 z-40 border-b px-5 sm:px-8">
      <nav
        aria-label={nav.rotulo}
        className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4"
      >
        <Link
          href="/#topo"
          className="flex min-h-[44px] items-center gap-2 text-2xl font-extrabold sm:gap-2.5 sm:text-[1.7rem] tracking-tight"
        >
          <Simbolo tamanho={42} />
          {site.nome}
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          <li>
            <Link href="/#como-funciona" className={link}>
              {nav.comoFunciona}
            </Link>
          </li>
          <li>
            <Link href="/#para-empresas" className={link}>
              {nav.empresas}
            </Link>
          </li>
          <li>
            <Link href="/#faq" className={link}>
              {nav.perguntas}
            </Link>
          </li>
        </ul>
        <Botao href="/participar/decisao?origem=nav" compacto>
          {nav.cta}
        </Botao>
      </nav>
    </div>
  );
}

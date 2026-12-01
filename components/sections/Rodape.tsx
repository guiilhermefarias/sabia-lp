import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { Pendente } from "@/components/ui/Pendente";
import { Simbolo } from "@/components/ui/Simbolo";

// Os links para /privacidade, /excluir-dados e /aprendizados entram na Fase 5,
// junto com as páginas.
export function Rodape() {
  const { rodape } = copy;
  return (
    <footer className="border-linha border-t px-5 py-14 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <p className="flex items-center gap-2.5 text-3xl font-extrabold tracking-tight">
            <Simbolo tamanho={44} />
            {site.nome}
          </p>
          <p className="bg-petroleo-claro text-petroleo mt-5 inline-block rounded-full px-4 py-1.5 text-sm font-bold">
            {rodape.aviso}
          </p>
        </div>

        <nav aria-label={rodape.navegacao}>
          <ul>
            {rodape.links.map((link) => (
              <li key={link.destino}>
                <a
                  href={link.destino}
                  className="hover:text-petroleo inline-flex min-h-[44px] items-center font-semibold"
                >
                  {link.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-tinta-suave space-y-4 text-[0.95rem]">
          <p>{rodape.privacidade}</p>
          <p>{site.vinculoAcademico}</p>
          {site.emailEncarregado ? (
            <p>
              {rodape.encarregado}{" "}
              <a
                href={`mailto:${site.emailEncarregado}`}
                className="text-tinta inline-flex min-h-[44px] items-center underline"
              >
                {site.emailEncarregado}
              </a>
            </p>
          ) : (
            <Pendente detalhe={copy.dev.emailEncarregado} />
          )}
        </div>
      </div>
    </footer>
  );
}

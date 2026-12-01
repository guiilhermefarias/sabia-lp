import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { Pendente } from "@/components/ui/Pendente";
import { Simbolo } from "@/components/ui/Simbolo";

// Os links para /privacidade, /excluir-dados e /aprendizados entram na Fase 5,
// junto com as páginas.
export function Rodape() {
  const { rodape } = copy;
  return (
    <footer className="border-linha border-t px-5 py-12 sm:px-8">
      <div className="text-tinta-suave mx-auto max-w-6xl space-y-4">
        <p className="text-tinta flex items-center gap-2 text-xl font-extrabold tracking-tight">
          <Simbolo tamanho={24} />
          {site.nome}
        </p>
        <p className="max-w-2xl">{site.vinculoAcademico}</p>
        <p className="max-w-2xl">{rodape.privacidade}</p>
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
    </footer>
  );
}

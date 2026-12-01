import { copy } from "@/content/copy";
import { faq } from "@/content/faq";
import { valoresCopy } from "@/lib/dados";
import { preencher } from "@/lib/formatar";
import { Secao } from "@/components/ui/Secao";

// <details> nativo: abre e fecha por teclado sem JavaScript.
export function Faq() {
  return (
    <Secao id="faq" titulo={copy.faqTitulo} fundo="superficie" centralizado>
      <div className="mx-auto max-w-3xl space-y-3">
        {faq.map((item) => (
          <details
            key={item.id}
            data-faq={item.id}
            className="shadow-cartao group rounded-3xl bg-white px-6"
          >
            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-bold [&::-webkit-details-marker]:hidden">
              {item.pergunta}
              <span
                aria-hidden="true"
                className="bg-petroleo-claro text-petroleo inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-2xl leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none"
              >
                +
              </span>
            </summary>
            <p className="text-tinta-suave pb-6">{preencher(item.resposta, valoresCopy)}</p>
          </details>
        ))}
      </div>
    </Secao>
  );
}

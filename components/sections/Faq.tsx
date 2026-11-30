import { copy } from "@/content/copy";
import { faq } from "@/content/faq";
import { Secao } from "@/components/ui/Secao";

// <details> nativo: abre e fecha por teclado sem JavaScript.
export function Faq() {
  return (
    <Secao id="faq" titulo={copy.faqTitulo} fundo="superficie">
      <div className="border-linha border-t">
        {faq.map((item) => (
          <details
            key={item.id}
            data-faq={item.id}
            className="border-linha group border-b"
          >
            <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-xl font-semibold [&::-webkit-details-marker]:hidden">
              {item.pergunta}
              <span
                aria-hidden="true"
                className="font-titulo text-petroleo text-3xl transition-transform group-open:rotate-45 motion-reduce:transition-none"
              >
                +
              </span>
            </summary>
            <p className="text-tinta-suave pb-6 text-lg">{item.resposta}</p>
          </details>
        ))}
      </div>
    </Secao>
  );
}

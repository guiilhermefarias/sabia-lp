import { imagens } from "@/content/imagens";
import { prototipo } from "@/content/prototipo";
import { Botao } from "@/components/ui/Botao";
import { Secao } from "@/components/ui/Secao";
import { Retrato } from "@/components/prototipo/pecas";

// Os seis perfis de exemplo do protótipo, mostrados no alto da página.
// São fictícios: cada cartão leva o selo "Exemplo ilustrativo" na foto
// e "(nome fictício)" ao lado do nome. Não tire nenhum dos dois.
export function VitrineConselheiros() {
  const { vitrine, conselheiros } = prototipo;
  return (
    <Secao
      id="conselheiros"
      titulo={vitrine.titulo}
      intro={vitrine.intro}
      fundo="superficie"
      centralizado
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(conselheiros).map(([id, conselheiro]) => (
          <li
            key={id}
            className="shadow-cartao flex items-start gap-4 rounded-3xl bg-white p-4"
          >
            <Retrato
              imagem={imagens[conselheiro.retrato]}
              className="w-28 shrink-0"
              tamanhos="112px"
            />
            <div>
              <h3 className="text-xl leading-tight font-extrabold tracking-tight">
                {conselheiro.nome}
              </h3>
              <p className="text-tinta-suave text-sm font-semibold">
                ({prototipo.nomeFicticio})
              </p>
              <p className="mt-2 text-[0.95rem] leading-snug">
                {conselheiro.trajetoria}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex justify-center">
        <Botao href="#prototipo" variante="contorno">
          {vitrine.cta}
        </Botao>
      </div>
    </Secao>
  );
}

import { copy } from "@/content/copy";
import { imagens } from "@/content/imagens";
import { Foto } from "@/components/ui/Foto";
import { Secao } from "@/components/ui/Secao";

export function ComoFunciona() {
  const { comoFunciona } = copy;
  return (
    <Secao id="como-funciona" titulo={comoFunciona.titulo} largura="larga">
      <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <ol className="space-y-12">
          {comoFunciona.passos.map((passo, indice) => (
            <li key={passo.titulo} className="grid gap-x-6 sm:grid-cols-[5rem_1fr]">
              <span
                aria-hidden="true"
                className="font-titulo text-petroleo text-7xl leading-none font-medium md:text-8xl"
              >
                {indice + 1}
              </span>
              <div className="mt-3 sm:mt-1">
                <h3 className="font-titulo text-2xl leading-snug font-medium">
                  {passo.titulo}
                </h3>
                <p className="text-tinta-suave mt-2 text-lg">{passo.texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <Foto
          imagem={imagens.conversaVideo}
          proporcao="aspect-[5/4]"
          tamanhos="(min-width: 1024px) 42vw, 100vw"
        />
      </div>
    </Secao>
  );
}

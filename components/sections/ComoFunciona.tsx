import { copy } from "@/content/copy";
import { imagens } from "@/content/imagens";
import { Carrossel } from "@/components/ui/Carrossel";
import { Foto } from "@/components/ui/Foto";
import { Secao } from "@/components/ui/Secao";

// Uma foto por passo, na mesma ordem de copy.comoFunciona.passos.
const fotos = [
  imagens.passoDescrever,
  imagens.passoCuradoria,
  imagens.conversaVideo,
];

// Os três passos em cartões com rolagem lateral.
export function ComoFunciona() {
  const { comoFunciona } = copy;
  return (
    <Secao id="como-funciona" titulo={comoFunciona.titulo} fundo="superficie">
      <Carrossel
        rotulo={comoFunciona.regiao}
        anterior={comoFunciona.anterior}
        proximo={comoFunciona.proximo}
        dica={comoFunciona.dica}
      >
        {comoFunciona.passos.map((passo, indice) => (
          <article
            key={passo.titulo}
            className="shadow-cartao flex w-[86%] shrink-0 snap-start flex-col rounded-3xl bg-white p-3 sm:w-[58%] lg:w-[42%]"
          >
            <Foto
              imagem={fotos[indice]}
              proporcao="aspect-[4/3]"
              tamanhos="(min-width: 1024px) 40vw, (min-width: 640px) 58vw, 86vw"
            />
            <div className="p-4 md:p-5">
              <p className="bg-petroleo inline-flex rounded-full px-3 py-1 text-sm font-bold text-white">
                {comoFunciona.rotuloPasso} {indice + 1}
              </p>
              <h3 className="mt-4 text-2xl leading-snug font-extrabold tracking-tight">
                {passo.titulo}
              </h3>
              <p className="text-tinta-suave mt-2">{passo.texto}</p>
            </div>
          </article>
        ))}
      </Carrossel>
    </Secao>
  );
}

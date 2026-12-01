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

// Os três passos, um slide por vez. No celular o slide é um cartão em pé;
// em telas largas, foto de um lado e texto do outro.
export function ComoFunciona() {
  const { comoFunciona } = copy;
  return (
    <Secao id="como-funciona" titulo={comoFunciona.titulo} fundo="superficie">
      <Carrossel
        rotulo={comoFunciona.regiao}
        anterior={comoFunciona.anterior}
        proximo={comoFunciona.proximo}
        dica={comoFunciona.dica}
        contador={comoFunciona.contador}
      >
        {comoFunciona.passos.map((passo, indice) => (
          <article
            key={passo.titulo}
            className="shadow-cartao grid w-[86%] shrink-0 snap-start items-center gap-2 rounded-3xl bg-white p-3 sm:w-[70%] lg:w-[90%] lg:grid-cols-2 lg:gap-6"
          >
            <Foto
              imagem={fotos[indice]}
              proporcao="aspect-[4/3]"
              tamanhos="(min-width: 1024px) 520px, (min-width: 640px) 70vw, 86vw"
            />
            <div className="p-4 md:p-6 lg:p-8">
              <p className="bg-petroleo inline-flex rounded-full px-4 py-1.5 text-sm font-bold text-white">
                {comoFunciona.rotuloPasso} {indice + 1}
              </p>
              <h3 className="mt-4 text-2xl leading-snug font-extrabold tracking-tight text-balance lg:text-4xl lg:leading-[1.15]">
                {passo.titulo}
              </h3>
              <p className="text-tinta-suave mt-3 lg:text-xl">{passo.texto}</p>
            </div>
          </article>
        ))}
      </Carrossel>
    </Secao>
  );
}

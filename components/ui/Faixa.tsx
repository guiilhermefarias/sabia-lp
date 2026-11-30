// Faixa de destaque de largura total: uma frase curta em letras grandes.
// Branco sobre ferrugem tem contraste de 6:1.
export function Faixa({ id, texto }: { id: string; texto: string }) {
  return (
    <aside
      data-secao={id}
      className="bg-ferrugem px-5 py-16 text-white sm:px-8 md:py-24"
    >
      <p className="font-titulo mx-auto max-w-4xl text-center text-3xl leading-tight font-medium text-balance italic sm:text-4xl md:text-6xl">
        {texto}
      </p>
    </aside>
  );
}

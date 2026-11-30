import { copy } from "@/content/copy";
import { site } from "@/content/site";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center gap-4 px-6 py-16">
      <h1 className="text-3xl font-semibold">{site.nome}</h1>
      <p className="font-semibold">{copy.emConstrucao.selo}</p>
      <p>{copy.emConstrucao.texto}</p>
    </main>
  );
}

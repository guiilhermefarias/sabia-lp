import { copy } from "@/content/copy";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center gap-6 px-6 py-16">
      <p className="text-sm font-semibold">{copy.hero.selo}</p>
      <h1 className="text-4xl leading-tight font-semibold">
        {copy.hero.headline}
      </h1>
      <p>{copy.emConstrucao}</p>
    </main>
  );
}

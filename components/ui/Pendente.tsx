import { copy } from "@/content/copy";
import { emDesenvolvimento } from "@/lib/formatar";

// Aviso de dado que falta. Aparece só em desenvolvimento;
// em produção o trecho simplesmente não é exibido.
export function Pendente({ detalhe }: { detalhe: string }) {
  if (!emDesenvolvimento) return null;
  return (
    <p className="border-ferrugem text-ferrugem my-6 border-2 border-dashed p-4 text-sm font-semibold">
      {copy.dev.pendente}. {detalhe}
    </p>
  );
}

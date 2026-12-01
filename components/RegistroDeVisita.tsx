"use client";

import { useEffect } from "react";
import { visita } from "@/lib/sessao";

// Anota de onde a pessoa veio (UTMs e site de origem) logo na chegada,
// em qualquer página. Sem isso, a campanha se perderia quando a pessoa
// chega pela página inicial e só depois abre o formulário.
export function RegistroDeVisita() {
  useEffect(() => {
    visita();
  }, []);
  return null;
}

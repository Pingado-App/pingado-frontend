"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/app/lib/utils/cn";

export interface EstrelasAvaliacaoProps {
  /** Nota atual (1–5) ou null se ainda não avaliado. */
  nota: number | null;
  /** Chamado quando o cliente escolhe uma nota. */
  onAvaliar: (nota: number) => void;
  /** Nome do café, para os leitores de tela ("Dar 4 estrelas para Legado"). */
  rotulo: string;
  desabilitado?: boolean;
}

const NOTAS = [1, 2, 3, 4, 5];

/**
 * Cinco estrelas clicáveis. Ao passar o mouse, acende até a estrela apontada.
 * É um grupo de radio buttons por baixo, então funciona também pelo teclado (setas).
 */
export function EstrelasAvaliacao({ nota, onAvaliar, rotulo, desabilitado = false }: EstrelasAvaliacaoProps) {
  const [emFoco, setEmFoco] = useState<number | null>(null);
  const acesas = emFoco ?? nota ?? 0;

  return (
    <div
      role="radiogroup"
      aria-label={`Nota para ${rotulo}`}
      className="flex items-center gap-1"
      onMouseLeave={() => setEmFoco(null)}
    >
      {NOTAS.map((valor) => (
        <label
          key={valor}
          className={cn("cursor-pointer rounded-sm p-0.5", desabilitado && "cursor-not-allowed opacity-60")}
          onMouseEnter={() => !desabilitado && setEmFoco(valor)}
        >
          <input
            type="radio"
            name={`nota-${rotulo}`}
            value={valor}
            checked={nota === valor}
            disabled={desabilitado}
            onChange={() => onAvaliar(valor)}
            className="peer sr-only"
            aria-label={`${valor} ${valor === 1 ? "estrela" : "estrelas"}`}
          />
          <Star
            aria-hidden
            strokeWidth={1.5}
            className={cn(
              "size-7 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-caramelo",
              valor <= acesas ? "fill-caramelo text-caramelo" : "fill-transparent text-cafe/50",
            )}
          />
        </label>
      ))}
    </div>
  );
}

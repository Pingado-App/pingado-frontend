import type { HTMLAttributes } from "react";
import { cn } from "@/app/lib/utils/cn";

export interface EyebrowProps extends HTMLAttributes<HTMLSpanElement> {
  tom?: "caramelo" | "verde" | "escuro" | "claro";
}

const tons = {
  caramelo: "text-caramelo-escuro",
  verde: "text-verde-claro",
  escuro: "text-cafe",
  claro: "text-creme/80",
};

/** Texto pequeno em caixa alta que fica acima dos títulos (ex.: "CAFÉ DA SEMANA"). */
export function Eyebrow({ tom = "caramelo", className, ...props }: EyebrowProps) {
  return (
    <span
      className={cn("inline-block text-xs font-semibold uppercase tracking-[0.2em]", tons[tom], className)}
      {...props}
    />
  );
}

import type { HTMLAttributes } from "react";
import { cn } from "@/app/lib/utils/cn";

type BadgeVariant = "neutro" | "verde" | "caramelo" | "escuro" | "solido";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantes: Record<BadgeVariant, string> = {
  neutro: "bg-creme-escuro text-cafe",
  verde: "bg-verde/10 text-verde",
  caramelo: "bg-caramelo/15 text-caramelo-escuro",
  escuro: "bg-tinta text-creme",
  solido: "bg-verde text-creme",
};

/** Etiqueta curta: nota de degustação, região, "Edição de dezembro"... */
export function Badge({ variant = "neutro", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-pill px-3 py-1 text-xs font-medium",
        variantes[variant],
        className,
      )}
      {...props}
    />
  );
}

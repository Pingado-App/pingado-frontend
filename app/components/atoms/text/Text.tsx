import type { HTMLAttributes } from "react";
import { cn } from "@/app/lib/utils/cn";

type TextSize = "lg" | "md" | "sm" | "xs";
type TextTone = "padrao" | "suave" | "claro";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: "p" | "span" | "div";
  tamanho?: TextSize;
  tom?: TextTone;
}

const tamanhos: Record<TextSize, string> = {
  lg: "text-lg md:text-xl leading-relaxed",
  md: "text-base leading-relaxed",
  sm: "text-sm leading-normal",
  xs: "text-xs leading-normal",
};

const tons: Record<TextTone, string> = {
  padrao: "text-tinta",
  suave: "text-cinza",
  claro: "text-creme",
};

export function Text({ as: Tag = "p", tamanho = "md", tom = "padrao", className, ...props }: TextProps) {
  return <Tag className={cn(tamanhos[tamanho], tons[tom], className)} {...props} />;
}

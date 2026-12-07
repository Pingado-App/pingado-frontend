import type { HTMLAttributes } from "react";
import { cn } from "@/app/lib/utils/cn";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  largura?: "estreito" | "padrao" | "largo";
}

const larguras = {
  estreito: "max-w-3xl",
  padrao: "max-w-6xl",
  largo: "max-w-7xl",
};

/** Centraliza o conteúdo e aplica o respiro lateral padrão de todas as seções. */
export function Container({ largura = "padrao", className, ...props }: ContainerProps) {
  return <div className={cn("mx-auto w-full px-5 md:px-8", larguras[largura], className)} {...props} />;
}

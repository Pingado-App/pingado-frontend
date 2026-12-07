import type { HTMLAttributes } from "react";
import { cn } from "@/app/lib/utils/cn";

type HeadingLevel = 1 | 2 | 3 | 4;
type HeadingSize = "xl" | "lg" | "md" | "sm";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Nível semântico (h1, h2...). */
  nivel?: HeadingLevel;
  /** Tamanho visual — independente do nível, para manter a hierarquia correta no HTML. */
  tamanho?: HeadingSize;
}

const tamanhos: Record<HeadingSize, string> = {
  xl: "text-5xl md:text-7xl leading-[1.05]",
  lg: "text-4xl md:text-5xl leading-tight",
  md: "text-2xl md:text-3xl leading-snug",
  sm: "text-xl leading-snug",
};

const tamanhoPadrao: Record<HeadingLevel, HeadingSize> = { 1: "xl", 2: "lg", 3: "md", 4: "sm" };

export function Heading({ nivel = 2, tamanho, className, children, ...props }: HeadingProps) {
  const Tag = `h${nivel}` as const;

  return (
    <Tag
      className={cn("font-display font-medium tracking-tight", tamanhos[tamanho ?? tamanhoPadrao[nivel]], className)}
      {...props}
    >
      {children}
    </Tag>
  );
}

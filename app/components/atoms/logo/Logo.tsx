import Link from "next/link";
import { cn } from "@/app/lib/utils/cn";

export interface LogoProps {
  tom?: "escuro" | "claro";
  tamanho?: "sm" | "md" | "lg";
  /** Se passado, a logo vira link (normalmente para "/"). */
  href?: string;
  className?: string;
}

const tamanhos = { sm: "text-xl", md: "text-2xl", lg: "text-4xl" };

/** Logo em texto por enquanto — troque pelo SVG oficial quando ele existir. */
export function Logo({ tom = "escuro", tamanho = "md", href, className }: LogoProps) {
  const conteudo = (
    <span
      className={cn(
        "font-display font-semibold tracking-tight",
        tom === "escuro" ? "text-cafe" : "text-creme",
        tamanhos[tamanho],
        className,
      )}
    >
      Pingado<span className="text-caramelo">.</span>
    </span>
  );

  if (!href) return conteudo;

  return (
    <Link href={href} aria-label="Pingado — página inicial" className="inline-flex">
      {conteudo}
    </Link>
  );
}

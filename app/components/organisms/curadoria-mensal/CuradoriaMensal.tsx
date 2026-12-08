import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/app/components/atoms/container/Container";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { CoffeeCard } from "@/app/components/molecules/coffee-card/CoffeeCard";
import type { Curadoria } from "@/app/lib/types/curadoria";
import { nomeDoMes } from "@/app/lib/utils/format-date";

export interface CuradoriaMensalProps {
  curadoria: Curadoria;
  /** Título fixo da seção. */
  titulo?: string;
  /** Texto do link que leva para a curadoria completa. */
  textoChamada?: string;
  /** Para onde o link leva. */
  hrefCuradoria?: string;
}

/**
 * Seção escura com os cafés da curadoria do mês.
 * O título da seção é fixo; tema, fala e autor da fala vêm da curadoria montada pelo administrador.
 */
export function CuradoriaMensal({
  curadoria,
  titulo = "Curadoria Mensal",
  textoChamada = "Ver curadoria mensal",
  hrefCuradoria = "/curadoria",
}: CuradoriaMensalProps) {
  return (
    <section aria-labelledby="curadoria-mensal-titulo" className="bg-verde-escuro py-16 md:py-20">
      <Container largura="largo" className="space-y-10">
        <div className="space-y-8">
          {/* Linha 1: título à esquerda, fala (com quem disse) à direita */}
          <div className="grid gap-6 md:grid-cols-[1fr_minmax(0,22rem)] md:items-end md:gap-16">
            <Heading nivel={2} tamanho="lg" id="curadoria-mensal-titulo" className="text-creme">
              {titulo}
            </Heading>

            <figure className="space-y-2">
              <blockquote className="line-clamp-3 text-sm leading-relaxed text-creme/85">
                “{curadoria.fala}”
              </blockquote>
              <figcaption className="text-[10px] font-semibold uppercase tracking-[0.15em] text-creme/50">
                — {curadoria.autorFala}
              </figcaption>
            </figure>
          </div>

          {/* Linha 2: badge da edição (mês + tema) à esquerda, link à direita */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-pill bg-creme/10 px-3 py-1 text-xs font-medium text-creme ring-1 ring-creme/15">
              <span aria-hidden className="size-1.5 rounded-full bg-caramelo" />
              Edição de {nomeDoMes(curadoria.mes)} · {curadoria.titulo}
            </span>

            <Link
              href={hrefCuradoria}
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-creme underline-offset-4 hover:underline"
            >
              {textoChamada}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>

        {/* Cards dos cafés */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {curadoria.cafes.map((cafe) => (
            <CoffeeCard key={cafe.id} cafe={cafe} />
          ))}
        </div>
      </Container>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/app/components/atoms/container/Container";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";
import { CoffeeCard } from "@/app/components/molecules/coffee-card/CoffeeCard";
import type { Curadoria } from "@/app/lib/types/curadoria";

export interface CuradoriaMensalProps {
  curadoria: Curadoria;
  /** Texto do link que leva para a curadoria completa. */
  textoChamada?: string;
  /** Para onde o link leva. */
  hrefCuradoria?: string;
}

/**
 * Seção escura com os cafés da curadoria do mês.
 * Título e descrição vêm da curadoria montada pelo administrador.
 */
export function CuradoriaMensal({
  curadoria,
  textoChamada = "Ver curadoria mensal",
  hrefCuradoria = "/curadoria",
}: CuradoriaMensalProps) {
  return (
    <section aria-labelledby="curadoria-mensal-titulo" className="bg-verde-escuro py-16 md:py-20">
      <Container largura="largo" className="space-y-10">
        {/* Cabeçalho: título e descrição à esquerda, link à direita */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <Heading nivel={2} tamanho="lg" id="curadoria-mensal-titulo" className="text-creme">
              {curadoria.titulo}
            </Heading>

            {/* line-clamp: se o administrador escrever um texto longo, corta em 2 linhas com "..." */}
            <Text tamanho="sm" tom="claro" className="line-clamp-2 text-creme/85">
              {curadoria.descricao}
            </Text>
          </div>

          <Link
            href={hrefCuradoria}
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-creme underline-offset-4 hover:underline"
          >
            {textoChamada}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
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

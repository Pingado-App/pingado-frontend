import { ArrowRight } from "lucide-react";
import { Button } from "@/app/components/atoms/buttons/Button";
import { Container } from "@/app/components/atoms/container/Container";
import { Eyebrow } from "@/app/components/atoms/eyebrow/Eyebrow";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";
import { CoffeeCard } from "@/app/components/molecules/coffee-card/CoffeeCard";
import type { Curadoria } from "@/app/lib/types/curadoria";
import { formatarEdicao } from "@/app/lib/utils/format-date";

export interface CuradoriaMensalProps {
  curadoria: Curadoria;
  /** Texto do botão que leva para a curadoria completa. */
  textoChamada?: string;
}

/**
 * Seção escura com os cafés da curadoria do mês.
 * Todos os textos vêm da curadoria montada pelo administrador.
 */
export function CuradoriaMensal({ curadoria, textoChamada = "Ver curadoria completa" }: CuradoriaMensalProps) {
  return (
    <section aria-labelledby="curadoria-mensal-titulo" className="bg-verde-escuro py-20 md:py-28">
      <Container largura="largo" className="space-y-12">
        {/* Cabeçalho: edição, título e descrição */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-3">
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-px w-10 bg-caramelo" />
              <Eyebrow tom="claro">{formatarEdicao(curadoria.mes, curadoria.ano)}</Eyebrow>
            </div>
            <Heading nivel={2} tamanho="lg" id="curadoria-mensal-titulo" className="text-creme">
              {curadoria.titulo}
            </Heading>
          </div>

          <Text tom="claro" className="max-w-md text-creme/75">
            {curadoria.descricao}
          </Text>
        </div>

        {/* Cards dos cafés */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {curadoria.cafes.map((cafe) => (
            <CoffeeCard key={cafe.id} cafe={cafe} />
          ))}
        </div>

        {/* Chamada para a página da curadoria completa */}
        <div className="flex justify-center">
          <Button variant="secundario" size="lg" iconeDireita={<ArrowRight className="size-5" />}>
            {textoChamada}
          </Button>
        </div>
      </Container>
    </section>
  );
}

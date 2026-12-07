import { ArrowRight, Package } from "lucide-react";
import { Button } from "@/app/components/atoms/buttons/Button";
import { Container } from "@/app/components/atoms/container/Container";
import { Eyebrow } from "@/app/components/atoms/eyebrow/Eyebrow";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";
import { CoffeeMeta } from "@/app/components/molecules/coffee-meta/CoffeeMeta";
import { TastingNotes } from "@/app/components/molecules/tasting-notes/TastingNotes";
import type { CafeDaSemana } from "@/app/lib/types/cafe";
import { formatarDiaEMes } from "@/app/lib/utils/format-date";

export interface HeroCafeDaSemanaProps {
  destaque: CafeDaSemana;
  /** Foto de fundo (mão segurando o café). Se o arquivo não existir, fica só o fundo escuro. */
  imagemFundo?: string;
}

export function HeroCafeDaSemana({
  destaque,
  imagemFundo = "/images/hero-cafe-da-semana.png",
}: HeroCafeDaSemanaProps) {
  const { cafe } = destaque;

  // Só mostra as informações que existem (a pontuação, por exemplo, é opcional no back)
  const informacoes = [
    { rotulo: "Origem", valor: `${cafe.origem}, ${cafe.regiao}` },
    { rotulo: "Torra", valor: cafe.torra },
    ...(cafe.pontuacao != null ? [{ rotulo: "Pontuação", valor: `${cafe.pontuacao} pts` }] : []),
  ];

  return (
    <section
      aria-labelledby="hero-cafe-da-semana-titulo"
      className="relative isolate flex min-h-svh items-end overflow-hidden bg-verde-escuro pb-16 pt-32 md:items-center md:pb-0"
    >
      {/* Fundo: a foto + um degradê escuro para o texto ficar legível */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${imagemFundo})` }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-verde-escuro via-verde-escuro/70 to-verde-escuro/20 md:bg-gradient-to-r md:from-verde-escuro md:via-verde-escuro/75 md:to-transparent"
      />

      <Container largura="largo" className="grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr]">
        <div className="max-w-xl space-y-7">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-caramelo" aria-hidden />
            <Eyebrow tom="claro">Café da semana · {formatarDiaEMes(destaque.semanaInicio)}</Eyebrow>
          </div>

          <div className="space-y-4">
            <Heading nivel={1} id="hero-cafe-da-semana-titulo" className="text-creme">
              {cafe.nome}
            </Heading>
            {cafe.descricao && (
              <Text tamanho="lg" tom="claro" className="text-creme/85">
                {cafe.descricao}
              </Text>
            )}
          </div>

          <TastingNotes notas={cafe.notasSensoriais} tom="claro" />

          <CoffeeMeta tom="claro" itens={informacoes} />

          <div className="flex flex-wrap gap-3 pt-2">
            <Button variant="secundario" size="lg" iconeEsquerda={<Package className="size-5" />}>
              Colocar na caixa
            </Button>
            <Button
              variant="contorno"
              size="lg"
              className="text-creme hover:bg-creme/10"
              iconeDireita={<ArrowRight className="size-5" />}
            >
              Conhecer o café
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

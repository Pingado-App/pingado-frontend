import Image from "next/image";
import { ArrowRight, Package } from "lucide-react";
import { Button } from "@/app/components/atoms/buttons/Button";
import { Container } from "@/app/components/atoms/container/Container";
import { Eyebrow } from "@/app/components/atoms/eyebrow/Eyebrow";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";
import { CoffeeMeta } from "@/app/components/molecules/coffee-meta/CoffeeMeta";
import { TastingNotes } from "@/app/components/molecules/tasting-notes/TastingNotes";
import type { Cafe } from "@/app/lib/types/cafe";

export interface HeroCafeDaSemanaProps {
  cafe: Cafe;
  /** Foto de fundo (mão segurando o café). Se o arquivo não existir, fica só o fundo escuro. */
  imagemFundo?: string;
}

export function HeroCafeDaSemana({
  cafe,
  imagemFundo = "/images/hero-cafe-da-semana.png",
}: HeroCafeDaSemanaProps) {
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
            <Eyebrow tom="claro">Café da semana · {cafe.edicao}</Eyebrow>
          </div>

          <div className="space-y-4">
            <Heading nivel={1} id="hero-cafe-da-semana-titulo" className="text-creme">
              {cafe.nome}
            </Heading>
            <Text tamanho="lg" tom="claro" className="text-creme/85">
              {cafe.descricao}
            </Text>
          </div>

          <TastingNotes notas={cafe.notasSensoriais} tom="claro" />

          <CoffeeMeta
            tom="claro"
            itens={[
              { rotulo: "Origem", valor: `${cafe.origem}, ${cafe.regiao}` },
              { rotulo: "Torra", valor: cafe.torra },
              { rotulo: "Pontuação", valor: `${cafe.pontuacao} pts` },
            ]}
          />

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

        {/* Pacote do café — só em telas maiores, para não poluir o mobile */}
        <div className="relative hidden justify-self-end md:block">
          <div className="relative w-64 rotate-3 overflow-hidden rounded-3xl bg-creme shadow-2xl shadow-black/40 ring-1 ring-creme/20 lg:w-72">
            <Image
              src={cafe.imagemPacote}
              alt={`Pacote do café ${cafe.nome}`}
              width={709}
              height={921}
              priority
              className="h-auto w-full"
            />
          </div>
          <span className="absolute -left-6 bottom-8 -rotate-6 rounded-pill bg-caramelo px-4 py-2 text-sm font-semibold text-tinta shadow-lg">
            {cafe.pesoGramas} g
          </span>
        </div>
      </Container>
    </section>
  );
}

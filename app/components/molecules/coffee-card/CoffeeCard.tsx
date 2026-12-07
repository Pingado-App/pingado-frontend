import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/app/components/atoms/eyebrow/Eyebrow";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";
import { TastingNotes } from "@/app/components/molecules/tasting-notes/TastingNotes";
import type { Cafe } from "@/app/lib/types/cafe";
import { cn } from "@/app/lib/utils/cn";

export interface CoffeeCardProps {
  cafe: Cafe;
  /** Texto do link do card. */
  textoLink?: string;
  className?: string;
}

/** Card de café em tom creme: foto do pacote, nome, origem, notas e link para a página do café. */
export function CoffeeCard({ cafe, textoLink = "Conhecer mais o café", className }: CoffeeCardProps) {
  return (
    <article className={cn("group flex flex-col overflow-hidden rounded-2xl bg-creme", className)}>
      {/* Foto do pacote */}
      <div className="relative aspect-square overflow-hidden bg-creme-escuro">
        <Image
          src={cafe.imagemPacote}
          alt={`Pacote do café ${cafe.nome}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Informações */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-1">
          <Eyebrow tom="caramelo" className="text-[10px]">
            Torra {cafe.torra.toLowerCase()} · {cafe.pontuacao} pts
          </Eyebrow>
          <Heading nivel={3} tamanho="sm" className="text-cafe">
            {cafe.nome}
          </Heading>
          <Text tamanho="sm" tom="suave">
            {cafe.origem}, {cafe.regiao}
          </Text>
        </div>

        <TastingNotes notas={cafe.notasSensoriais} />

        {/* mt-auto empurra o link para o fim do card, alinhando todos os cards */}
        <Link
          href={`/cafes/${cafe.id}`}
          className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-verde underline-offset-4 hover:underline"
        >
          {textoLink}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

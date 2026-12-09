import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/app/components/atoms/eyebrow/Eyebrow";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";
import { FotoFazenda } from "@/app/components/molecules/foto-fazenda/FotoFazenda";
import type { FazendaParceira } from "@/app/lib/types/fazenda";

export interface CartaoFazendaProps {
  fazenda: FazendaParceira;
  /** Posição na lista (só muda as cores da ilustração quando falta foto). */
  indice?: number;
}

/** Card de fazenda: paisagem, região, nome, café que está na xícara do cliente e link. */
export function CartaoFazenda({ fazenda, indice = 0 }: CartaoFazendaProps) {
  return (
    <article className="group flex flex-col gap-5">
      <FotoFazenda
        src={fazenda.fotoUrl}
        alt={`Paisagem da ${fazenda.nome}`}
        variacao={indice}
        className="aspect-[4/3] rounded-2xl"
      />

      <div className="space-y-2">
        <Eyebrow tom="verde" className="text-[10px]">
          {fazenda.regiao}, {fazenda.estado}
        </Eyebrow>
        <Heading nivel={3} tamanho="md" className="text-cafe">
          {fazenda.nome}
        </Heading>
        <Text tamanho="sm" tom="suave">
          Na sua xícara: <span className="font-medium text-cafe">{fazenda.cafeNaXicara}</span>
        </Text>
      </div>

      <Link
        href={`/fazendas/${fazenda.slug}`}
        className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-verde underline-offset-4 hover:underline"
      >
        Conhecer a fazenda
        <ArrowUpRight
          className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden
        />
      </Link>
    </article>
  );
}

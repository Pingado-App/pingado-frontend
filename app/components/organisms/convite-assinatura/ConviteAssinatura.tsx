import Link from "next/link";
import { Container } from "@/app/components/atoms/container/Container";
import { Eyebrow } from "@/app/components/atoms/eyebrow/Eyebrow";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";

export interface ConviteAssinaturaProps {
  titulo: string;
  texto: string;
  acao?: { href: string; rotulo: string };
}

/**
 * Ocupa o lugar do card "Minha assinatura" quando não há o que mostrar:
 * visitante sem login, cliente que ainda não assina ou erro ao carregar.
 */
export function ConviteAssinatura({ titulo, texto, acao }: ConviteAssinaturaProps) {
  return (
    <section aria-labelledby="convite-assinatura-titulo" className="py-12 md:py-16">
      <Container largura="largo">
        <div className="flex flex-col gap-6 rounded-2xl bg-creme-escuro p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-xl space-y-2">
            <Eyebrow tom="escuro" className="text-[10px] tracking-[0.08em]">
              Minha assinatura
            </Eyebrow>
            <Heading nivel={2} tamanho="md" id="convite-assinatura-titulo" className="text-cafe">
              {titulo}
            </Heading>
            <Text tamanho="sm">{texto}</Text>
          </div>

          {acao && (
            <Link
              href={acao.href}
              className="inline-flex h-9 shrink-0 items-center justify-center rounded-pill border border-verde px-5 text-sm font-medium text-verde transition-colors hover:bg-verde/5"
            >
              {acao.rotulo}
            </Link>
          )}
        </div>
      </Container>
    </section>
  );
}

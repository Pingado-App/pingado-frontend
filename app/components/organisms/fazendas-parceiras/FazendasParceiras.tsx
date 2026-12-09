import { Container } from "@/app/components/atoms/container/Container";
import { Eyebrow } from "@/app/components/atoms/eyebrow/Eyebrow";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";
import { CartaoFazenda } from "@/app/components/molecules/cartao-fazenda/CartaoFazenda";
import type { FazendaParceira } from "@/app/lib/types/fazenda";

export interface FazendasParceirasProps {
  fazendas: FazendaParceira[];
}

/** Seção com as fazendas de onde vêm os cafés do mês. */
export function FazendasParceiras({ fazendas }: FazendasParceirasProps) {
  return (
    <section aria-labelledby="fazendas-parceiras-titulo" className="py-16 md:py-20">
      <Container largura="largo" className="space-y-10">
        <div className="max-w-xl space-y-3">
          <Eyebrow tom="caramelo">Quem cultiva faz parte</Eyebrow>
          <Heading nivel={2} tamanho="lg" id="fazendas-parceiras-titulo" className="text-cafe">
            Fazendas parceiras
          </Heading>
          <Text tom="suave">Gente de verdade, cuidado em cada colheita e um Brasil inteiro para descobrir.</Text>
        </div>

        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {fazendas.map((fazenda, indice) => (
            <CartaoFazenda key={fazenda.id} fazenda={fazenda} indice={indice} />
          ))}
        </div>
      </Container>
    </section>
  );
}

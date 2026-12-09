import { Container } from "@/app/components/atoms/container/Container";
import { Eyebrow } from "@/app/components/atoms/eyebrow/Eyebrow";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";
import { CartaoAvaliacao } from "@/app/components/molecules/cartao-avaliacao/CartaoAvaliacao";
import type { CaixaParaAvaliar } from "@/app/lib/types/avaliacao";
import { nomeDoMes } from "@/app/lib/utils/format-date";

export interface AvalieSeusCafesProps {
  caixa: CaixaParaAvaliar;
}

/** Seção em tom areia para o cliente dar nota aos cafés da última caixa que recebeu. */
export function AvalieSeusCafes({ caixa }: AvalieSeusCafesProps) {
  const pacotes = `${caixa.quantidadePacotes} ${caixa.quantidadePacotes === 1 ? "pacote" : "pacotes"}`;
  const descricaoCaixa = caixa.mes
    ? `Sua caixa de ${nomeDoMes(caixa.mes).toLowerCase()}, com ${pacotes}.`
    : `Sua última caixa, com ${pacotes}.`;

  return (
    <section aria-labelledby="avalie-seus-cafes-titulo" className="bg-creme-escuro py-16 md:py-20">
      <Container largura="largo" className="space-y-10">
        <div className="space-y-3 text-center">
          <Eyebrow tom="caramelo">Sua opinião apura a nossa curadoria</Eyebrow>
          <Heading nivel={2} tamanho="lg" id="avalie-seus-cafes-titulo" className="text-cafe">
            E aí, como foi o último gole?
          </Heading>
          <Text tom="suave">
            <span className="font-medium text-cafe">Avalie seus cafés</span> · {descricaoCaixa}
          </Text>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {caixa.itens.map((item) => (
            <CartaoAvaliacao key={item.cafe.id} pedidoId={caixa.pedidoId} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}

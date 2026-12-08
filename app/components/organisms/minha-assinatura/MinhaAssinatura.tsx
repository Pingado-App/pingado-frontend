import { Badge, type BadgeProps } from "@/app/components/atoms/badge/Badge";
import { Button } from "@/app/components/atoms/buttons/Button";
import { Container } from "@/app/components/atoms/container/Container";
import { Eyebrow } from "@/app/components/atoms/eyebrow/Eyebrow";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";
import { OrderTracker } from "@/app/components/molecules/order-tracker/OrderTracker";
import type { Assinatura, StatusAssinatura } from "@/app/lib/types/assinatura";
import { formatarDiaMesCurto } from "@/app/lib/utils/format-date";

interface MinhaAssinaturaProps {
  assinatura: Assinatura;
}

// Cada status tem um texto e uma cor de badge (evita um monte de if)
const statusConfig: Record<StatusAssinatura, { rotulo: string; variant: BadgeProps["variant"] }> = {
  AGUARDANDO_PAGAMENTO: { rotulo: "Aguardando pagamento", variant: "caramelo" },
  ATIVA: { rotulo: "Ativa", variant: "solido" },
  PAUSADA: { rotulo: "Pausada", variant: "caramelo" },
  CANCELADA: { rotulo: "Cancelada", variant: "neutro" },
};

// Estilo dos botões de contorno verde usados na seção
const botaoContorno = "border-verde text-verde hover:bg-verde/5";

/** Resumo da assinatura do cliente logado: plano, próxima entrega e andamento do pedido. */
export function MinhaAssinatura({ assinatura }: MinhaAssinaturaProps) {
  const status = statusConfig[assinatura.status];
  const { pedidoAtual } = assinatura;

  return (
    <section aria-labelledby="minha-assinatura-titulo" className="py-12 md:py-16">
      <Container largura="largo">
        <div className="grid gap-10 rounded-2xl bg-creme-escuro p-8 md:p-10 lg:grid-cols-[minmax(240px,auto)_1fr] lg:items-center lg:gap-20">
          {/* Lado esquerdo: saudação, plano e status */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Eyebrow tom="escuro" className="text-[10px] tracking-[0.08em]">
                Minha assinatura
              </Eyebrow>
              <Heading nivel={2} tamanho="md" id="minha-assinatura-titulo" className="text-cafe">
                Olá, {assinatura.nomeCliente}.
              </Heading>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Text as="span" tamanho="sm">
                {assinatura.plano} · {assinatura.pacotesPorCaixa} pacotes
              </Text>
              <Badge variant={status.variant} className="px-2 py-0.5 text-[10px]">
                <span aria-hidden className="size-1.5 rounded-full bg-current" />
                {status.rotulo}
              </Badge>
            </div>

            <Button variant="contorno" size="sm" className={botaoContorno}>
              Ver assinatura
            </Button>
          </div>

          {/* Lado direito: próxima entrega e andamento do pedido */}
          <div className="space-y-5">
            {assinatura.proximaRenovacao && (
              <div className="flex items-baseline gap-4">
                <Text as="span" tamanho="sm">
                  Sua próxima caixa
                </Text>
                <span className="font-display text-3xl text-verde">
                  {formatarDiaMesCurto(assinatura.proximaRenovacao)}
                </span>
              </div>
            )}

            {pedidoAtual ? (
              <OrderTracker etapaAtual={pedidoAtual.etapa} />
            ) : (
              <Text tamanho="sm" tom="suave">
                Nenhuma caixa a caminho no momento.
              </Text>
            )}

            <Button variant="contorno" size="sm" className={botaoContorno}>
              Trocar cafés da próxima caixa
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

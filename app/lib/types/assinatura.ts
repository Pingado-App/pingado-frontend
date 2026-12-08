/** Situação da assinatura do cliente. */
export type StatusAssinatura = "AGUARDANDO_PAGAMENTO" | "ATIVA" | "PAUSADA" | "CANCELADA";

/** Etapas do pedido, na ordem em que acontecem. */
export type EtapaPedido = "SEPARANDO" | "ENVIADO" | "ENTREGUE";

/** Pedido (caixa) mais recente do cliente. */
export interface PedidoAtual {
  id: number;
  /** Número do pedido para o cliente (ex.: "PG-2026-000123"). */
  numero: string;
  etapa: EtapaPedido;
}

/** Resumo da assinatura exibido na home do cliente logado. */
export interface Assinatura {
  id: number;
  nomeCliente: string;
  /** Ex.: "Mensal", "Descoberta". */
  plano: string;
  pacotesPorCaixa: number;
  status: StatusAssinatura;
  /** Data da próxima renovação ("AAAA-MM-DD"). Pode não existir (ex.: cancelada). */
  proximaRenovacao: string | null;
  /** Pode não existir (ex.: pedido ainda aguardando pagamento ou cancelado). */
  pedidoAtual?: PedidoAtual;
}

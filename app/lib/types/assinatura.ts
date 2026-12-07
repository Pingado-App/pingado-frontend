/** Situação da assinatura do cliente. */
export type StatusAssinatura = "ATIVA" | "PAUSADA" | "CANCELADA";

/** Etapas do pedido, na ordem em que acontecem. */
export type EtapaPedido = "SEPARANDO" | "ENVIADO" | "ENTREGUE";

/** Pedido (caixa) que está a caminho do cliente. */
export interface PedidoAtual {
  id: number;
  etapa: EtapaPedido;
  /** Código de rastreio dos Correios/transportadora (só existe depois de enviado). */
  codigoRastreio?: string;
}

/** Resumo da assinatura exibido na home do cliente logado. */
export interface Assinatura {
  id: number;
  nomeCliente: string;
  /** Ex.: "Mensal", "Trimestral", "Anual". */
  plano: string;
  pacotesPorCaixa: number;
  status: StatusAssinatura;
  /** Data da próxima entrega, no formato ISO com horário (evita o bug de fuso). */
  proximaEntrega: string;
  /** Pode não existir (ex.: assinatura pausada, sem caixa a caminho). */
  pedidoAtual?: PedidoAtual;
}

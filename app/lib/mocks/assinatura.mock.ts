import type { Assinatura } from "@/app/lib/types/assinatura";

/** Dados estáticos da assinatura — trocar pela chamada à API quando o endpoint existir. */
export const assinaturaMock: Assinatura = {
  id: 1,
  nomeCliente: "Daniel",
  plano: "Mensal",
  pacotesPorCaixa: 4,
  status: "ATIVA",
  proximaEntrega: "2026-12-15T12:00:00",
  pedidoAtual: {
    id: 1024,
    etapa: "ENVIADO",
    codigoRastreio: "PG123456789BR",
  },
};

import "server-only";

import type { AssinaturaDTO, PaginaDTO, PedidoResumoDTO } from "@/app/lib/api/dto";
import { paraAssinatura } from "@/app/lib/api/mappers";
import { getAutenticado } from "@/app/lib/api/servidor";
import type { Assinatura } from "@/app/lib/types/assinatura";
import type { Usuario } from "@/app/lib/types/usuario";

/** Ordem de prioridade quando o cliente tem mais de uma assinatura. */
const prioridade: Record<AssinaturaDTO["status"], number> = {
  ATIVA: 0,
  PAUSADA: 1,
  AGUARDANDO_PAGAMENTO: 2,
  CANCELADA: 3,
};

/**
 * Assinatura principal do cliente + o pedido mais recente (para o rastreio).
 * null se ele ainda não assina nada.
 */
export async function buscarMinhaAssinatura(usuario: Usuario): Promise<Assinatura | null> {
  // As duas chamadas são independentes, então rodam em paralelo
  const [assinaturas, pedidos] = await Promise.all([
    getAutenticado<AssinaturaDTO[]>("/api/v1/assinaturas/minhas"),
    getAutenticado<PaginaDTO<PedidoResumoDTO>>("/api/v1/pedidos/meus?size=1"),
  ]);

  if (!assinaturas || assinaturas.length === 0) return null;

  const principal = [...assinaturas].sort((a, b) => prioridade[a.status] - prioridade[b.status])[0];
  const ultimoPedido = pedidos?.conteudo[0];

  return paraAssinatura(principal, usuario.nome, ultimoPedido);
}

import "server-only";

import type { CaixaParaAvaliarDTO } from "@/app/lib/api/dto";
import { paraCaixaParaAvaliar } from "@/app/lib/api/mappers";
import { getAutenticado } from "@/app/lib/api/servidor";
import type { CaixaParaAvaliar } from "@/app/lib/types/avaliacao";

/**
 * Última caixa entregue ao cliente logado, com as notas já dadas.
 * null se não há sessão ou se nenhuma caixa chegou ainda (o back responde 404).
 */
export async function buscarCaixaParaAvaliar(): Promise<CaixaParaAvaliar | null> {
  const dto = await getAutenticado<CaixaParaAvaliarDTO>("/api/v1/avaliacoes/ultima-caixa");
  return dto && dto.itens.length > 0 ? paraCaixaParaAvaliar(dto) : null;
}

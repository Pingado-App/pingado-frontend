import "server-only";

import type { CafeDaSemanaDTO, CuradoriaDTO } from "@/app/lib/api/dto";
import { paraCafeDaSemana, paraCuradoria, paraFazendasParceiras } from "@/app/lib/api/mappers";
import { getPublico } from "@/app/lib/api/servidor";
import type { CafeDaSemana } from "@/app/lib/types/cafe";
import type { Curadoria } from "@/app/lib/types/curadoria";
import type { FazendaParceira } from "@/app/lib/types/fazenda";

/** Café da semana atual. null se o administrador ainda não definiu nenhum. */
export async function buscarCafeDaSemana(): Promise<CafeDaSemana | null> {
  const dto = await getPublico<CafeDaSemanaDTO>("/api/v1/cafe-da-semana");
  return dto ? paraCafeDaSemana(dto) : null;
}

/** Curadoria em vigor (a do mês ou, se ainda não houver, a mais recente). */
export async function buscarCuradoriaAtual(): Promise<Curadoria | null> {
  const dto = await getPublico<CuradoriaDTO>("/api/v1/curadorias/atual");
  return dto ? paraCuradoria(dto) : null;
}

/**
 * Fazendas por trás dos cafés da curadoria em vigor (no máximo {limite}).
 * Assim a seção sempre mostra de onde vêm os cafés que o cliente está recebendo.
 */
export async function buscarFazendasParceiras(limite = 3): Promise<FazendaParceira[]> {
  const dto = await getPublico<CuradoriaDTO>("/api/v1/curadorias/atual");
  return dto ? paraFazendasParceiras(dto.cafes).slice(0, limite) : [];
}

import "server-only";

import type { CafeDaSemanaDTO, CuradoriaDTO } from "@/app/lib/api/dto";
import { paraCafeDaSemana, paraCuradoria } from "@/app/lib/api/mappers";
import { getPublico } from "@/app/lib/api/servidor";
import type { CafeDaSemana } from "@/app/lib/types/cafe";
import type { Curadoria } from "@/app/lib/types/curadoria";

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

import type { Cafe } from "@/app/lib/types/cafe";

/**
 * Curadoria mensal montada pelo administrador.
 * Todos os textos da seção vêm daqui — nada fica fixo no componente.
 */
export interface Curadoria {
  id: number;
  /** Mês da edição (1 = janeiro, 12 = dezembro). */
  mes: number;
  ano: number;
  /** Tema da edição, escrito pelo administrador. */
  titulo: string;
  /** Fala curta (até 140 caracteres), exibida entre aspas. */
  fala: string;
  /** Quem disse a fala, ex.: "Seu Ademir, Sítio Pico da Bandeira". */
  autorFala: string;
  imagemCapa: string | null;
  cafes: Cafe[];
}

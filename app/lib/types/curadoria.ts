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
  /** Texto do curador apresentando a edição. */
  descricao: string;
  imagemCapa: string | null;
  cafes: Cafe[];
}

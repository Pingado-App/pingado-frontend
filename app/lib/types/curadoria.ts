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
  /** Título da seção, escrito pelo administrador. */
  titulo: string;
  /** Texto de apresentação da edição. */
  descricao: string;
  /** Texto do botão que leva para a página da curadoria completa. */
  textoChamada: string;
  cafes: Cafe[];
}

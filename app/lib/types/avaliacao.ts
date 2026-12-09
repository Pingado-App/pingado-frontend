import type { Cafe } from "@/app/lib/types/cafe";

/** Um café da caixa recebida, com a nota que o cliente deu. */
export interface ItemParaAvaliar {
  cafe: Cafe;
  /** Quantos pacotes desse café vieram. */
  quantidade: number;
  /** De 1 a 5; null = ainda não avaliado. */
  nota: number | null;
}

/** Última caixa entregue ao cliente, pronta para ser avaliada. */
export interface CaixaParaAvaliar {
  pedidoId: number;
  /** Mês em que a caixa chegou (1 = janeiro). null se o back não informou. */
  mes: number | null;
  quantidadePacotes: number;
  itens: ItemParaAvaliar[];
}

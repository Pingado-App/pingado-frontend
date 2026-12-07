/** Café como o front usa nos componentes (convertido a partir do CafeResumoDTO da API). */
export interface Cafe {
  id: number;
  nome: string;
  /** Usado na URL da página do café: /cafes/{slug} */
  slug: string;
  /** Frase de apresentação (no café da semana vem do texto de destaque do administrador). */
  descricao?: string;
  /** Nome da fazenda. */
  fazenda: string;
  /** Região da fazenda (ex.: "Norte Pioneiro"). */
  origem: string;
  /** Estado (ex.: "PR"). */
  regiao: string;
  torra: "Clara" | "Média-clara" | "Média" | "Média-escura" | "Escura";
  notasSensoriais: string[];
  /** Pontuação SCA (0–100). Pode não ter sido informada. */
  pontuacao: number | null;
  pesoGramas: number;
  precoPacote: number;
  /** Foto principal do café. Pode não existir. */
  imagemPacote: string | null;
  emEstoque: boolean;
}

/** Destaque da semana: o café + o texto escrito pelo administrador. */
export interface CafeDaSemana {
  /** Segunda-feira da semana, "AAAA-MM-DD". */
  semanaInicio: string;
  cafe: Cafe;
}

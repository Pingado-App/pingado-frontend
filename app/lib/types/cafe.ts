/** Café exibido na vitrine (por enquanto vem de mock; depois virá da API do back). */
export interface Cafe {
  id: number;
  nome: string;
  /** Frase curta de apresentação. */
  descricao: string;
  origem: string;
  regiao: string;
  torra: "Clara" | "Média-clara" | "Média" | "Média-escura" | "Escura";
  notasSensoriais: string[];
  /** Pontuação SCA (0–100). */
  pontuacao: number;
  pesoGramas: number;
  imagemPacote: string;
  /** Ex.: "Edição de dezembro". */
  edicao: string;
}

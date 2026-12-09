/**
 * Formato dos dados como o back (Spring Boot) devolve.
 * Espelha os records Java (CafeResumo, CuradoriaResposta...). Não use direto nos componentes:
 * os services convertem para os tipos do front em app/lib/types.
 */

export type NivelTorraDTO = "CLARA" | "MEDIA_CLARA" | "MEDIA" | "MEDIA_ESCURA" | "ESCURA";
export type StatusAssinaturaDTO = "AGUARDANDO_PAGAMENTO" | "ATIVA" | "PAUSADA" | "CANCELADA";
export type StatusPedidoDTO =
  | "AGUARDANDO_PAGAMENTO"
  | "PAGO"
  | "EM_PREPARACAO"
  | "ENVIADO"
  | "ENTREGUE"
  | "CANCELADO";
export type PerfilDTO = "CLIENTE" | "PARCEIRO" | "ADMIN";

export interface NotaSensorialDTO {
  id: number;
  nome: string;
  categoria: string;
}

export interface FazendaResumoDTO {
  id: number;
  nome: string;
  slug: string;
  cidade: string;
  regiao: string;
  estado: string;
  fotoUrl: string | null;
  daCasa: boolean;
}

export interface CafeResumoDTO {
  id: number;
  nome: string;
  slug: string;
  variedade: string;
  processo: string;
  nivelTorra: NivelTorraDTO;
  pontuacaoSca: number | null;
  precoPacote: number;
  pesoGramas: number;
  fotoCapa: string | null;
  notas: NotaSensorialDTO[];
  fazenda: FazendaResumoDTO;
  tipo: "CASA" | "PARCEIRO";
  emEstoque: boolean;
}

export interface CafeDaSemanaDTO {
  id: number;
  /** "AAAA-MM-DD" (segunda-feira da semana) */
  semanaInicio: string;
  textoDestaque: string | null;
  cafe: CafeResumoDTO;
}

export interface CuradoriaDTO {
  id: number;
  /** "AAAA-MM" */
  mesReferencia: string;
  tema: string;
  /** Fala curta exibida entre aspas na home. */
  textoCurador: string;
  /** Quem disse a fala (null = equipe do Pingado). */
  autorFala: string | null;
  imagemCapaUrl: string | null;
  status: string;
  publicadaEm: string | null;
  cafes: CafeResumoDTO[];
}

export interface PlanoDTO {
  id: number;
  nome: string;
  quantidadePacotes: number;
  precoMensal: number;
  precoPorPacote: number;
  descricao: string | null;
  ativo: boolean;
}

export interface AssinaturaDTO {
  id: number;
  plano: PlanoDTO;
  moagem: string;
  status: StatusAssinaturaDTO;
  origem: string;
  valorMensal: number;
  /** "AAAA-MM-DD" */
  proximaRenovacao: string | null;
  pularProximoMes: boolean;
  podePularMes: boolean;
  pausadaAte: string | null;
  mesesRestantes: number | null;
  criadaEm: string;
}

export interface PedidoResumoDTO {
  id: number;
  numero: string;
  tipo: string;
  status: StatusPedidoDTO;
  quantidadePacotes: number;
  total: number;
  miniaturas: string[];
  clienteNome: string;
  criadoEm: string;
}

export interface PaginaDTO<T> {
  conteudo: T[];
  pagina: number;
  tamanho: number;
  totalElementos: number;
  totalPaginas: number;
  ultima: boolean;
}

export interface UsuarioDTO {
  id: number;
  nome: string;
  email: string;
  telefone: string | null;
  perfil: PerfilDTO;
  ativo: boolean;
  criadoEm: string;
}

export interface TokenDTO {
  accessToken: string;
  refreshToken: string;
  tipo: string;
  expiraEmSegundos: number;
  usuario: UsuarioDTO;
}

/** Formato único de erro do back (ErroResposta.java). */
export interface ErroDTO {
  status: number;
  erro: string;
  mensagem: string;
  campos?: Record<string, string>;
}

/** Um café da última caixa entregue (GET /api/v1/avaliacoes/ultima-caixa). */
export interface ItemParaAvaliarDTO {
  cafe: CafeResumoDTO;
  /** Pacotes desse café na caixa. */
  quantidade: number;
  /** Nota já dada (1–5) ou null se ainda não avaliou. */
  nota: number | null;
}

export interface CaixaParaAvaliarDTO {
  pedidoId: number;
  numero: string;
  /** "AAAA-MM-DDTHH:mm:ss" */
  entregueEm: string | null;
  quantidadePacotes: number;
  itens: ItemParaAvaliarDTO[];
}

/** Resposta do PUT /api/v1/avaliacoes. */
export interface AvaliacaoDTO {
  id: number;
  pedidoId: number;
  cafeId: number;
  nota: number;
  comentario: string | null;
}

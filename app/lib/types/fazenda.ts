/** Fazenda que aparece na seção "Fazendas parceiras" da home. */
export interface FazendaParceira {
  id: number;
  nome: string;
  /** Usado na URL da página da fazenda: /fazendas/{slug} */
  slug: string;
  cidade: string;
  /** Região produtora (ex.: "Norte Pioneiro"). */
  regiao: string;
  /** Sigla do estado (ex.: "PR"). */
  estado: string;
  /** Foto da paisagem. Pode não existir (aí o card mostra uma ilustração). */
  fotoUrl: string | null;
  /** Café dessa fazenda que está na curadoria do mês. */
  cafeNaXicara: string;
}

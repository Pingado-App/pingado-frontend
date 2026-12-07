/**
 * Formata uma data ISO por extenso.
 * Ex.: "2026-12-15T12:00:00" -> "15 de dezembro"
 */
export function formatarDiaEMes(dataIso: string): string {
  return new Date(dataIso).toLocaleDateString("pt-BR", { day: "numeric", month: "long" });
}

/**
 * Formata uma data ISO no formato curto dia/mês.
 * Ex.: "2026-12-15T12:00:00" -> "15/12"
 */
export function formatarDiaMesCurto(dataIso: string): string {
  return new Date(dataIso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}

/**
 * Monta o nome da edição a partir do mês e do ano.
 * Ex.: (12, 2026) -> "Edição de dezembro de 2026"
 */
export function formatarEdicao(mes: number, ano: number): string {
  // Dia 15 ao meio-dia evita qualquer problema de fuso horário
  const nomeMes = new Date(ano, mes - 1, 15, 12).toLocaleDateString("pt-BR", { month: "long" });
  return `Edição de ${nomeMes} de ${ano}`;
}

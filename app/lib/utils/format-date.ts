/**
 * Converte o texto de data da API em Date sem o bug de fuso horário.
 * "2026-12-15" sozinho é lido como meia-noite em UTC (no Brasil vira dia 14),
 * então datas sem horário recebem meio-dia.
 */
function paraData(data: string): Date {
  return new Date(/^\d{4}-\d{2}-\d{2}$/.test(data) ? `${data}T12:00:00` : data);
}

/**
 * Formata uma data por extenso.
 * Ex.: "2026-12-15" -> "15 de dezembro"
 */
export function formatarDiaEMes(data: string): string {
  return paraData(data).toLocaleDateString("pt-BR", { day: "numeric", month: "long" });
}

/**
 * Formata uma data no formato curto dia/mês.
 * Ex.: "2026-12-15" -> "15/12"
 */
export function formatarDiaMesCurto(data: string): string {
  return paraData(data).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}

/**
 * Monta o nome da edição a partir do mês e do ano.
 * Ex.: (12, 2026) -> "Edição de dezembro de 2026"
 */
export function formatarEdicao(mes: number, ano: number): string {
  const nomeMes = new Date(ano, mes - 1, 15, 12).toLocaleDateString("pt-BR", { month: "long" });
  return `Edição de ${nomeMes} de ${ano}`;
}

/**
 * Nome do mês com a primeira letra maiúscula.
 * Ex.: 9 -> "Setembro"
 */
export function nomeDoMes(mes: number): string {
  const nome = new Date(2026, mes - 1, 15, 12).toLocaleDateString("pt-BR", { month: "long" });
  return nome.charAt(0).toUpperCase() + nome.slice(1);
}

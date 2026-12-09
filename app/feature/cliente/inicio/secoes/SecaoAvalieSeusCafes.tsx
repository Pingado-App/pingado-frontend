import { connection } from "next/server";
import { AvalieSeusCafes } from "@/app/components/organisms/avalie-seus-cafes/AvalieSeusCafes";
import { buscarCaixaParaAvaliar } from "@/app/lib/services/avaliacao";

/**
 * Avaliação dos cafés da última caixa entregue.
 * Só aparece para quem está logado e já recebeu alguma caixa.
 */
export async function SecaoAvalieSeusCafes() {
  // Avisa o Next que esta seção depende da requisição (dados ao vivo da API)
  await connection();

  try {
    const caixa = await buscarCaixaParaAvaliar();
    if (!caixa) return null;
    return <AvalieSeusCafes caixa={caixa} />;
  } catch (erro) {
    // A seção é um extra: se der erro, a home segue sem ela
    console.error("[HOME] Erro ao buscar a caixa para avaliar:", erro);
    return null;
  }
}

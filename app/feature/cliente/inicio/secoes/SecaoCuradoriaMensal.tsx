import { connection } from "next/server";
import { Container } from "@/app/components/atoms/container/Container";
import { Text } from "@/app/components/atoms/text/Text";
import { CuradoriaMensal } from "@/app/components/organisms/curadoria-mensal/CuradoriaMensal";
import { buscarCuradoriaAtual } from "@/app/lib/services/catalogo";

/** Busca a curadoria em vigor na API. Se ainda não houver nenhuma publicada, a seção não aparece. */
export async function SecaoCuradoriaMensal() {
  // Avisa o Next que esta seção depende da requisição (dados ao vivo da API),
  // então ela é buscada a cada acesso em vez de ser congelada no build
  await connection();

  try {
    const curadoria = await buscarCuradoriaAtual();
    if (!curadoria || curadoria.cafes.length === 0) return null;
    return <CuradoriaMensal curadoria={curadoria} />;
  } catch (erro) {
    console.error("[HOME] Erro ao buscar a curadoria:", erro);
    return (
      <section className="bg-verde-escuro py-20">
        <Container largura="largo">
          <Text tom="claro">Não foi possível carregar a curadoria do mês agora.</Text>
        </Container>
      </section>
    );
  }
}

/** Esqueleto mostrado enquanto a API responde. */
export function SecaoCuradoriaMensalCarregando() {
  return (
    <section aria-busy className="bg-verde-escuro py-20 md:py-28">
      <Container largura="largo" className="animate-pulse space-y-12">
        <div className="h-12 w-96 max-w-full rounded-xl bg-creme/15" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="aspect-[3/4] rounded-2xl bg-creme/10" />
          ))}
        </div>
      </Container>
    </section>
  );
}

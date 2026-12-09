import { connection } from "next/server";
import { Container } from "@/app/components/atoms/container/Container";
import { FazendasParceiras } from "@/app/components/organisms/fazendas-parceiras/FazendasParceiras";
import { buscarFazendasParceiras } from "@/app/lib/services/catalogo";

/** Fazendas dos cafés da curadoria do mês. Se não houver nenhuma, a seção não aparece. */
export async function SecaoFazendasParceiras() {
  // Avisa o Next que esta seção depende da requisição (dados ao vivo da API)
  await connection();

  try {
    const fazendas = await buscarFazendasParceiras();
    if (fazendas.length === 0) return null;
    return <FazendasParceiras fazendas={fazendas} />;
  } catch (erro) {
    console.error("[HOME] Erro ao buscar as fazendas:", erro);
    return null;
  }
}

/** Esqueleto mostrado enquanto a API responde. */
export function SecaoFazendasParceirasCarregando() {
  return (
    <section aria-busy className="py-16 md:py-20">
      <Container largura="largo" className="animate-pulse space-y-10">
        <div className="h-12 w-80 max-w-full rounded-xl bg-creme-escuro" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="aspect-[4/3] rounded-2xl bg-creme-escuro" />
          ))}
        </div>
      </Container>
    </section>
  );
}

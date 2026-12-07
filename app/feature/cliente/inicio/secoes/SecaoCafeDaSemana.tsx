import { connection } from "next/server";
import { Container } from "@/app/components/atoms/container/Container";
import { Text } from "@/app/components/atoms/text/Text";
import { HeroCafeDaSemana } from "@/app/components/organisms/hero-cafe-da-semana/HeroCafeDaSemana";
import { buscarCafeDaSemana } from "@/app/lib/services/catalogo";

/** Busca o café da semana na API e monta o hero. */
export async function SecaoCafeDaSemana() {
  // Avisa o Next que esta seção depende da requisição (dados ao vivo da API),
  // então ela é buscada a cada acesso em vez de ser congelada no build
  await connection();

  try {
    const destaque = await buscarCafeDaSemana();
    if (!destaque) return <HeroAviso texto="O café da semana ainda não foi escolhido. Volte em breve!" />;
    return <HeroCafeDaSemana destaque={destaque} />;
  } catch (erro) {
    console.error("[HOME] Erro ao buscar o café da semana:", erro);
    return <HeroAviso texto="Não foi possível carregar o café da semana agora." />;
  }
}

/** Mesmo fundo do hero, para o header (que fica por cima) continuar legível. */
function HeroAviso({ texto }: { texto: string }) {
  return (
    <section className="flex min-h-[60svh] items-end bg-verde-escuro pb-16 pt-32">
      <Container largura="largo">
        <Text tom="claro" tamanho="lg">
          {texto}
        </Text>
      </Container>
    </section>
  );
}

/** Esqueleto mostrado enquanto a API responde. */
export function SecaoCafeDaSemanaCarregando() {
  return (
    <section aria-busy className="flex min-h-svh items-center bg-verde-escuro pt-32">
      <Container largura="largo" className="max-w-xl animate-pulse space-y-6">
        <div className="h-3 w-56 rounded-full bg-creme/15" />
        <div className="h-16 w-80 rounded-xl bg-creme/15" />
        <div className="h-4 w-full rounded-full bg-creme/10" />
        <div className="h-4 w-2/3 rounded-full bg-creme/10" />
      </Container>
    </section>
  );
}

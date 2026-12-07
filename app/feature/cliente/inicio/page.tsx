import { Header } from "@/app/components/organisms/header/Header";
import { HeroCafeDaSemana } from "@/app/components/organisms/hero-cafe-da-semana/HeroCafeDaSemana";
import { cafeDaSemanaMock } from "@/app/lib/mocks/cafe-da-semana.mock";

/** Home do cliente — por enquanto só a primeira dobra (café da semana). */
export default function InicioClientePage() {
  return (
    <>
      <Header tom="claro" sobreposto pacotesNaCaixa={0} />
      <main>
        <HeroCafeDaSemana cafe={cafeDaSemanaMock} />
      </main>
    </>
  );
}

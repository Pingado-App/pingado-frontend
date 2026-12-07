import { CuradoriaMensal } from "@/app/components/organisms/curadoria-mensal/CuradoriaMensal";
import { DescubraSeuCafe } from "@/app/components/organisms/descubra-seu-cafe/DescubraSeuCafe";
import { Footer } from "@/app/components/organisms/footer/Footer";
import { Header } from "@/app/components/organisms/header/Header";
import { HeroCafeDaSemana } from "@/app/components/organisms/hero-cafe-da-semana/HeroCafeDaSemana";
import { MinhaAssinatura } from "@/app/components/organisms/minha-assinatura/MinhaAssinatura";
import { assinaturaMock } from "@/app/lib/mocks/assinatura.mock";
import { cafeDaSemanaMock } from "@/app/lib/mocks/cafe-da-semana.mock";
import { curadoriaMock } from "@/app/lib/mocks/curadoria.mock";

/** Home do cliente logado. */
export default function InicioClientePage() {
  return (
    <>
      <Header tom="claro" sobreposto pacotesNaCaixa={0} />
      <main>
        <HeroCafeDaSemana cafe={cafeDaSemanaMock} />
        <MinhaAssinatura assinatura={assinaturaMock} />
        <CuradoriaMensal curadoria={curadoriaMock} />
        <DescubraSeuCafe />
      </main>
      <Footer />
    </>
  );
}

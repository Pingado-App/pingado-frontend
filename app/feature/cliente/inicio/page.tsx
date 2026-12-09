import { Suspense } from "react";
import { DescubraSeuCafe } from "@/app/components/organisms/descubra-seu-cafe/DescubraSeuCafe";
import { Footer } from "@/app/components/organisms/footer/Footer";
import { Header } from "@/app/components/organisms/header/Header";
import { SecaoCafeDaSemana, SecaoCafeDaSemanaCarregando } from "./secoes/SecaoCafeDaSemana";
import { SecaoHeader } from "./secoes/SecaoHeader";
import { SecaoCuradoriaMensal, SecaoCuradoriaMensalCarregando } from "./secoes/SecaoCuradoriaMensal";
import { SecaoMinhaAssinatura, SecaoMinhaAssinaturaCarregando } from "./secoes/SecaoMinhaAssinatura";

/**
 * Home do cliente.
 * Cada seção busca os próprios dados na API dentro de um <Suspense>: a página aparece na hora
 * e cada parte é preenchida quando a resposta chega (uma seção lenta não trava as outras).
 */
export default function InicioClientePage() {
  return (
    <>
      {/* Enquanto a sessão é consultada, aparece o header de visitante */}
      <Suspense fallback={<Header tom="claro" sobreposto />}>
        <SecaoHeader tom="claro" sobreposto />
      </Suspense>
      <main>
        <Suspense fallback={<SecaoCafeDaSemanaCarregando />}>
          <SecaoCafeDaSemana />
        </Suspense>

        <Suspense fallback={<SecaoMinhaAssinaturaCarregando />}>
          <SecaoMinhaAssinatura />
        </Suspense>

        <Suspense fallback={<SecaoCuradoriaMensalCarregando />}>
          <SecaoCuradoriaMensal />
        </Suspense>

        <DescubraSeuCafe />
      </main>
      <Footer />
    </>
  );
}

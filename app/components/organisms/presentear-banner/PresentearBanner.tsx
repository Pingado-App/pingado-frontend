import Image from "next/image";
import Link from "next/link";
import { Gift } from "lucide-react";
import { Container } from "@/app/components/atoms/container/Container";
import { Eyebrow } from "@/app/components/atoms/eyebrow/Eyebrow";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";

export interface PresentearBannerProps {
  /** Para onde o botão leva. */
  hrefPresentear?: string;
  /** Texto da vantagem ao lado do botão. */
  vantagem?: string;
  /** Foto do pacote em destaque. */
  imagem?: string;
}

/** Banner em tom areia convidando a dar uma assinatura de presente. */
export function PresentearBanner({
  hrefPresentear = "/presentear",
  vantagem = "10% off no plano de 12 meses",
  imagem = "/images/cafes/legado.webp",
}: PresentearBannerProps) {
  return (
    <section aria-labelledby="presentear-titulo" className="py-12 md:py-16">
      <Container largura="largo">
        <div className="grid items-center gap-10 overflow-hidden rounded-2xl bg-creme-escuro px-8 py-12 md:grid-cols-[1fr_auto] md:px-14 md:py-14">
          {/* Texto e chamada */}
          <div className="max-w-lg space-y-5">
            <Eyebrow tom="caramelo">Presente bom é o que se repete.</Eyebrow>
            <Heading nivel={2} tamanho="lg" id="presentear-titulo" className="text-cafe">
              Dê uma assinatura de presente
            </Heading>
            <Text className="text-tinta/80">Um novo café, um novo motivo para lembrar de você.</Text>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
              {/* É um link (leva para outra página), mas com visual de botão */}
              <Link
                href={hrefPresentear}
                className="inline-flex h-11 items-center gap-2 rounded-pill bg-caramelo px-6 font-medium text-tinta transition-colors hover:bg-caramelo-escuro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramelo"
              >
                <Gift className="size-4" aria-hidden />
                Presentear com Pingado
              </Link>
              <Text as="span" tamanho="sm" className="font-medium text-cafe-claro">
                {vantagem}
              </Text>
            </div>
          </div>

          {/* Pacote sobre um pedestal */}
          <div className="mx-auto flex w-60 flex-col items-center md:w-64">
            <div className="relative z-10 -mb-6 size-44 overflow-hidden rounded-2xl shadow-xl shadow-cafe/20 md:size-48">
              <Image src={imagem} alt="Pacote de café Pingado para presente" fill sizes="192px" className="object-cover" />
            </div>
            {/* Pedestal: topo (elipse clara), corpo e sombra da base */}
            <div aria-hidden className="relative w-full">
              <div className="relative z-[1] h-12 rounded-[50%] bg-creme" />
              <div className="-mt-6 h-16 bg-gradient-to-b from-borda to-borda/70" />
              <div className="-mt-6 h-12 rounded-[50%] bg-borda/70" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

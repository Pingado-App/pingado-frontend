import Image from "next/image";
import Link from "next/link";
import { Container } from "@/app/components/atoms/container/Container";
import { Eyebrow } from "@/app/components/atoms/eyebrow/Eyebrow";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";

export interface DescubraSeuCafeProps {
  /** Quantidade de perguntas do quiz (aparece no texto). */
  quantidadePerguntas?: number;
  /** Para onde o botão leva. */
  hrefQuiz?: string;
}

/** Convite para o quiz "Descubra seu café" — pensado para quem ainda não sabe o que escolher. */
export function DescubraSeuCafe({ quantidadePerguntas = 6, hrefQuiz = "/quiz" }: DescubraSeuCafeProps) {
  return (
    <section aria-labelledby="descubra-seu-cafe-titulo" className="py-12 md:py-16">
      <Container largura="largo">
        <div className="grid items-center gap-8 overflow-hidden rounded-2xl bg-salvia px-8 py-10 md:grid-cols-[1fr_auto] md:px-12 md:py-12">
          {/* Texto e botão */}
          <div className="max-w-md space-y-4">

            <Heading
              nivel={2}
              tamanho="lg"
              id="descubra-seu-cafe-titulo"
              className="font-light text-cafe"
            >
              Descubra seu café
            </Heading>

            <Text tamanho="sm" className="text-tinta/85">
              Não sabe por onde começar? Responda {quantidadePerguntas} perguntas e a gente indica o café com a
              sua cara.
            </Text>

            {/* É um link (leva para outra página), mas com visual de botão */}
            <Link
              href={hrefQuiz}
              className="inline-flex h-10 items-center justify-center rounded-pill bg-oliva px-8 text-sm font-medium text-creme transition-colors hover:bg-oliva-escuro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oliva"
            >
              Começar o quiz
            </Link>
          </div>

          {/* Ilustração (decorativa) */}
          <Image
            src="/images/ilustracoes/descubra-seu-cafe.png"
            alt=""
            width={284}
            height={192}
            className="mx-auto h-auto w-64 md:mr-8 md:w-72"
          />
        </div>
      </Container>
    </section>
  );
}

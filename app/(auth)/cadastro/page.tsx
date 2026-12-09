import { Suspense } from "react";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";
import { CadastroForm } from "@/app/components/organisms/cadastro-form/CadastroForm";
import { destinoSeguro } from "@/app/lib/utils/destino-seguro";

type Props = { searchParams: Promise<{ de?: string }> };

export default function CadastroPage({ searchParams }: Props) {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Heading nivel={1} tamanho="md" className="text-cafe">
          Crie sua conta
        </Heading>
        <Text tamanho="sm" tom="suave">
          Leva um minuto. Depois é só escolher seu plano e receber café especial em casa.
        </Text>
      </div>

      <Suspense>
        <FormularioComDestino searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function FormularioComDestino({ searchParams }: Props) {
  const { de } = await searchParams;
  return <CadastroForm destino={destinoSeguro(de)} />;
}

import { Suspense } from "react";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";
import { LoginForm } from "@/app/components/organisms/login-form/LoginForm";
import { destinoSeguro } from "@/app/lib/utils/destino-seguro";

type Props = { searchParams: Promise<{ de?: string }> };

export default function LoginPage({ searchParams }: Props) {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Heading nivel={1} tamanho="md" className="text-cafe">
          Que bom te ver de novo
        </Heading>
        <Text tamanho="sm" tom="suave">
          Entre para acompanhar sua assinatura e montar sua caixa.
        </Text>
      </div>

      {/* O destino vem da URL (?de=/assinaturas), por isso fica dentro de Suspense */}
      <Suspense>
        <FormularioComDestino searchParams={searchParams} />
      </Suspense>

      {/* Atalho só em desenvolvimento: o back cria esse cliente sozinho no perfil dev */}
      {process.env.NODE_ENV === "development" && (
        <div className="rounded-xl border border-dashed border-borda px-4 py-3 text-xs text-cinza">
          <span className="font-semibold text-tinta">Conta de teste:</span> cliente@pingado.dev · Cafe@1234
        </div>
      )}
    </div>
  );
}

async function FormularioComDestino({ searchParams }: Props) {
  const { de } = await searchParams;
  return <LoginForm destino={destinoSeguro(de)} />;
}

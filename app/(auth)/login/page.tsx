import { Suspense } from "react";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Logo } from "@/app/components/atoms/logo/Logo";
import { Text } from "@/app/components/atoms/text/Text";
import { LoginForm } from "@/app/components/organisms/login-form/LoginForm";

/**
 * Página de login provisória — o visual definitivo vem do Figma.
 * O formulário usa o destino da URL (?de=/assinaturas), por isso fica dentro de Suspense.
 */
export default function LoginPage({ searchParams }: { searchParams: Promise<{ de?: string }> }) {
  return (
    <main className="flex min-h-svh items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm space-y-8">
        <div className="space-y-3 text-center">
          <Logo href="/" tamanho="lg" />
          <Heading nivel={1} tamanho="md" className="text-cafe">
            Entrar
          </Heading>
          <Text tamanho="sm" tom="suave">
            Acompanhe sua assinatura e monte sua caixa.
          </Text>
        </div>

        <Suspense>
          <FormularioComDestino searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function FormularioComDestino({ searchParams }: { searchParams: Promise<{ de?: string }> }) {
  const { de } = await searchParams;
  // Só aceita caminhos internos, para ninguém usar o login para mandar o usuário para outro site
  const destino = de?.startsWith("/") && !de.startsWith("//") ? de : "/";
  return <LoginForm destino={destino} />;
}

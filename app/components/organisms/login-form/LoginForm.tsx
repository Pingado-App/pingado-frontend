"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/app/components/atoms/buttons/Button";
import { Input } from "@/app/components/atoms/input/Input";
import { Text } from "@/app/components/atoms/text/Text";
import { FormField } from "@/app/components/molecules/form-field/FormField";
import { PasswordField } from "@/app/components/molecules/password-field/PasswordField";

export interface LoginFormProps {
  /** Para onde ir depois de entrar. */
  destino?: string;
}

/** Formulário de login. Chama a rota /api/auth/login do próprio Next, que guarda os cookies. */
export function LoginForm({ destino = "/" }: LoginFormProps) {
  const router = useRouter();
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  async function entrar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro(null);

    const dados = new FormData(evento.currentTarget);
    const email = String(dados.get("email") ?? "").trim();
    const senha = String(dados.get("senha") ?? "");

    if (!email || !senha) {
      setErro("Preencha o e-mail e a senha.");
      return;
    }

    setCarregando(true);
    try {
      const resposta = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });

      if (!resposta.ok) {
        const corpo = (await resposta.json().catch(() => null)) as { mensagem?: string } | null;
        setErro(corpo?.mensagem ?? "Não foi possível entrar.");
        return;
      }

      router.replace(destino);
      router.refresh();
    } catch {
      setErro("Não foi possível conectar. Tente de novo.");
    } finally {
      setCarregando(false);
    }
  }

  const linkCadastro = destino === "/" ? "/cadastro" : `/cadastro?de=${encodeURIComponent(destino)}`;

  return (
    <form onSubmit={entrar} className="space-y-5" noValidate>
      <FormField id="email" rotulo="E-mail">
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="voce@email.com"
          required
          invalido={!!erro}
        />
      </FormField>

      <FormField id="senha" rotulo="Senha">
        <PasswordField id="senha" name="senha" autoComplete="current-password" required invalido={!!erro} />
      </FormField>

      {erro && (
        <div role="alert" className="rounded-xl bg-erro/10 px-4 py-3 text-sm text-erro">
          {erro}
        </div>
      )}

      <Button type="submit" larguraTotal carregando={carregando}>
        Entrar
      </Button>

      <Text tamanho="sm" tom="suave" className="text-center">
        Ainda não tem conta?{" "}
        <Link href={linkCadastro} className="font-medium text-verde underline-offset-4 hover:underline">
          Criar conta
        </Link>
      </Text>
    </form>
  );
}

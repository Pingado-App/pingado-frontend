"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/app/components/atoms/buttons/Button";
import { Input } from "@/app/components/atoms/input/Input";
import { Text } from "@/app/components/atoms/text/Text";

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
    setCarregando(true);

    const dados = new FormData(evento.currentTarget);

    try {
      const resposta = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: dados.get("email"), senha: dados.get("senha") }),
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

  return (
    <form onSubmit={entrar} className="space-y-5" noValidate>
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-tinta">
          E-mail
        </label>
        <Input id="email" name="email" type="email" autoComplete="email" required invalido={!!erro} />
      </div>

      <div className="space-y-2">
        <label htmlFor="senha" className="text-sm font-medium text-tinta">
          Senha
        </label>
        <Input
          id="senha"
          name="senha"
          type="password"
          autoComplete="current-password"
          required
          invalido={!!erro}
        />
      </div>

      {erro && (
        <Text tamanho="sm" role="alert" className="text-erro">
          {erro}
        </Text>
      )}

      <Button type="submit" larguraTotal carregando={carregando}>
        Entrar
      </Button>
    </form>
  );
}

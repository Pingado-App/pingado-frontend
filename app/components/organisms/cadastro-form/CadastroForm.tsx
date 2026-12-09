"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/app/components/atoms/buttons/Button";
import { Input } from "@/app/components/atoms/input/Input";
import { Text } from "@/app/components/atoms/text/Text";
import { FormField } from "@/app/components/molecules/form-field/FormField";
import { PasswordField } from "@/app/components/molecules/password-field/PasswordField";

export interface CadastroFormProps {
  /** Para onde ir depois de criar a conta. */
  destino?: string;
}

type Campo = "nome" | "email" | "telefone" | "senha";
type ErrosCampos = Partial<Record<Campo, string>>;

/** Mesma regra do back: 8 a 72 caracteres, com pelo menos uma letra e um número. */
const SENHA_VALIDA = /^(?=.*[A-Za-z])(?=.*\d).{8,72}$/;

function validar(dados: Record<Campo, string>): ErrosCampos {
  const erros: ErrosCampos = {};
  if (!dados.nome) erros.nome = "Informe seu nome.";
  if (!dados.email) erros.email = "Informe seu e-mail.";
  else if (!/^\S+@\S+\.\S+$/.test(dados.email)) erros.email = "E-mail inválido.";
  if (dados.telefone && !/^\d{10,11}$/.test(dados.telefone)) erros.telefone = "Use DDD + número, só dígitos.";
  if (!SENHA_VALIDA.test(dados.senha)) erros.senha = "Mínimo de 8 caracteres, com letra e número.";
  return erros;
}

/** Formulário de criar conta. A rota /api/auth/cadastro cria o cliente e já deixa logado. */
export function CadastroForm({ destino = "/" }: CadastroFormProps) {
  const router = useRouter();
  const [erros, setErros] = useState<ErrosCampos>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  async function criarConta(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErroGeral(null);

    const form = new FormData(evento.currentTarget);
    const dados: Record<Campo, string> = {
      nome: String(form.get("nome") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      telefone: String(form.get("telefone") ?? "").replace(/\D/g, ""),
      senha: String(form.get("senha") ?? ""),
    };

    const encontrados = validar(dados);
    setErros(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setCarregando(true);
    try {
      const resposta = await fetch("/api/auth/cadastro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...dados, telefone: dados.telefone || null }),
      });

      if (!resposta.ok) {
        const corpo = (await resposta.json().catch(() => null)) as
          | { mensagem?: string; campos?: ErrosCampos }
          | null;
        // Erro de um campo (ex.: e-mail já cadastrado) aparece embaixo do próprio campo;
        // o aviso geral fica só para o resto (servidor fora do ar etc.)
        if (corpo?.campos && Object.keys(corpo.campos).length > 0) {
          setErros(corpo.campos);
        } else {
          setErroGeral(corpo?.mensagem ?? "Não foi possível criar a conta.");
        }
        return;
      }

      router.replace(destino);
      router.refresh();
    } catch {
      setErroGeral("Não foi possível conectar. Tente de novo.");
    } finally {
      setCarregando(false);
    }
  }

  const linkLogin = destino === "/" ? "/login" : `/login?de=${encodeURIComponent(destino)}`;

  return (
    <form onSubmit={criarConta} className="space-y-5" noValidate>
      <FormField id="nome" rotulo="Nome" erro={erros.nome}>
        <Input id="nome" name="nome" autoComplete="name" placeholder="Como podemos te chamar?" invalido={!!erros.nome} />
      </FormField>

      <FormField id="email" rotulo="E-mail" erro={erros.email}>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="voce@email.com"
          invalido={!!erros.email}
        />
      </FormField>

      <FormField
        id="telefone"
        rotulo="Telefone"
        extra={<span className="text-xs text-cinza">Opcional</span>}
        erro={erros.telefone}
        dica="Para avisos de entrega."
      >
        <Input
          id="telefone"
          name="telefone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="47 99999-8888"
          invalido={!!erros.telefone}
        />
      </FormField>

      <FormField id="senha" rotulo="Senha" erro={erros.senha} dica="Mínimo de 8 caracteres, com letra e número.">
        <PasswordField id="senha" name="senha" autoComplete="new-password" invalido={!!erros.senha} />
      </FormField>

      {erroGeral && (
        <div role="alert" className="rounded-xl bg-erro/10 px-4 py-3 text-sm text-erro">
          {erroGeral}
        </div>
      )}

      <Button type="submit" larguraTotal carregando={carregando}>
        Criar conta
      </Button>

      <Text tamanho="sm" tom="suave" className="text-center">
        Já tem conta?{" "}
        <Link href={linkLogin} className="font-medium text-verde underline-offset-4 hover:underline">
          Entrar
        </Link>
      </Text>
    </form>
  );
}

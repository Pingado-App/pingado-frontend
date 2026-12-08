import "server-only";

import { cookies } from "next/headers";
import { apiUrl, COOKIE_TOKEN } from "@/app/lib/api/config";
import type { ErroDTO } from "@/app/lib/api/dto";

/** Erro de chamada à API, com o status HTTP e a mensagem do back. */
export class ApiErro extends Error {
  constructor(
    public readonly status: number,
    mensagem: string,
  ) {
    super(mensagem);
    this.name = "ApiErro";
  }
}

async function lerErro(resposta: Response): Promise<ApiErro> {
  const corpo = (await resposta.json().catch(() => null)) as ErroDTO | null;
  return new ApiErro(resposta.status, corpo?.mensagem ?? `A API respondeu ${resposta.status}.`);
}

/**
 * GET em um endpoint público (catálogo, curadoria, café da semana).
 * Devolve null quando o back responde 404 (ex.: ainda não há café da semana).
 */
export async function getPublico<T>(caminho: string): Promise<T | null> {
  const resposta = await fetch(`${apiUrl()}${caminho}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (resposta.status === 404) return null;
  if (!resposta.ok) throw await lerErro(resposta);
  return (await resposta.json()) as T;
}

/**
 * GET em um endpoint que exige login, usando o token guardado no cookie.
 * Devolve null quando não há sessão (sem cookie, ou o back respondeu 401).
 */
export async function getAutenticado<T>(caminho: string): Promise<T | null> {
  const token = (await cookies()).get(COOKIE_TOKEN)?.value;
  if (!token) return null;

  const resposta = await fetch(`${apiUrl()}${caminho}`, {
    headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (resposta.status === 401) return null;
  if (resposta.status === 404) return null;
  if (!resposta.ok) throw await lerErro(resposta);
  return (await resposta.json()) as T;
}

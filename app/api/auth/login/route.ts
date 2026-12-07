import { NextResponse } from "next/server";
import { apiUrl, COOKIE_REFRESH, COOKIE_TOKEN, opcoesCookie, REFRESH_MAX_AGE_SEGUNDOS } from "@/app/lib/api/config";
import type { ErroDTO, TokenDTO } from "@/app/lib/api/dto";
import { paraUsuario } from "@/app/lib/api/mappers";

/**
 * Login: repassa e-mail e senha ao back e guarda os tokens em cookies httpOnly.
 * Assim o token nunca fica acessível ao JavaScript do navegador.
 */
export async function POST(req: Request) {
  const dados = (await req.json().catch(() => null)) as { email?: unknown; senha?: unknown } | null;

  if (typeof dados?.email !== "string" || typeof dados?.senha !== "string" || !dados.email.trim() || !dados.senha) {
    return NextResponse.json({ mensagem: "Informe o e-mail e a senha." }, { status: 400 });
  }

  let resposta: Response;
  try {
    resposta = await fetch(`${apiUrl()}/api/v1/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email: dados.email.trim(), senha: dados.senha }),
      cache: "no-store",
    });
  } catch (erro) {
    console.error("[LOGIN] Não foi possível conectar ao back:", erro);
    return NextResponse.json({ mensagem: "Não foi possível conectar ao servidor." }, { status: 503 });
  }

  if (!resposta.ok) {
    const erro = (await resposta.json().catch(() => null)) as ErroDTO | null;
    const credenciaisErradas = resposta.status === 401 || resposta.status === 403;
    return NextResponse.json(
      { mensagem: credenciaisErradas ? "E-mail ou senha inválidos." : (erro?.mensagem ?? "Não foi possível entrar.") },
      { status: credenciaisErradas ? 401 : resposta.status },
    );
  }

  const tokens = (await resposta.json()) as TokenDTO;

  const saida = NextResponse.json({ usuario: paraUsuario(tokens.usuario) });
  saida.cookies.set(COOKIE_TOKEN, tokens.accessToken, opcoesCookie(tokens.expiraEmSegundos));
  saida.cookies.set(COOKIE_REFRESH, tokens.refreshToken, opcoesCookie(REFRESH_MAX_AGE_SEGUNDOS));
  return saida;
}

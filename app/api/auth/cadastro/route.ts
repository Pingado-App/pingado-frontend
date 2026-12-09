import { NextResponse } from "next/server";
import { apiUrl, COOKIE_REFRESH, COOKIE_TOKEN, opcoesCookie, REFRESH_MAX_AGE_SEGUNDOS } from "@/app/lib/api/config";
import type { ErroDTO, TokenDTO } from "@/app/lib/api/dto";
import { paraUsuario } from "@/app/lib/api/mappers";

/**
 * Criar conta: repassa os dados ao back (/auth/cadastro), que cria o cliente e já devolve os tokens.
 * Os tokens vão para cookies httpOnly, então a pessoa sai do cadastro logada.
 */
export async function POST(req: Request) {
  const dados = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!dados) {
    return NextResponse.json({ mensagem: "Dados inválidos." }, { status: 400 });
  }

  let resposta: Response;
  try {
    resposta = await fetch(`${apiUrl()}/api/v1/auth/cadastro`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        nome: dados.nome,
        email: dados.email,
        senha: dados.senha,
        telefone: dados.telefone || null,
      }),
      cache: "no-store",
    });
  } catch (erro) {
    console.error("[CADASTRO] Não foi possível conectar ao back:", erro);
    return NextResponse.json({ mensagem: "Não foi possível conectar ao servidor." }, { status: 503 });
  }

  if (!resposta.ok) {
    // Repassa a mensagem e os erros por campo do back (ex.: "E-mail já cadastrado")
    const erro = (await resposta.json().catch(() => null)) as ErroDTO | null;
    return NextResponse.json(
      { mensagem: erro?.mensagem ?? "Não foi possível criar a conta.", campos: erro?.campos },
      { status: resposta.status },
    );
  }

  const tokens = (await resposta.json()) as TokenDTO;

  const saida = NextResponse.json({ usuario: paraUsuario(tokens.usuario) }, { status: 201 });
  saida.cookies.set(COOKIE_TOKEN, tokens.accessToken, opcoesCookie(tokens.expiraEmSegundos));
  saida.cookies.set(COOKIE_REFRESH, tokens.refreshToken, opcoesCookie(REFRESH_MAX_AGE_SEGUNDOS));
  return saida;
}

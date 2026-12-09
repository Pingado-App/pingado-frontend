import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { apiUrl, COOKIE_TOKEN } from "@/app/lib/api/config";
import type { AvaliacaoDTO, ErroDTO } from "@/app/lib/api/dto";

/**
 * Avaliar um café: o navegador chama esta rota e ela repassa ao back com o token do cookie
 * (o token é httpOnly, então o JavaScript da página não consegue enviá-lo sozinho).
 */
export async function PUT(req: Request) {
  const token = (await cookies()).get(COOKIE_TOKEN)?.value;
  if (!token) {
    return NextResponse.json({ mensagem: "Entre na sua conta para avaliar." }, { status: 401 });
  }

  const dados = (await req.json().catch(() => null)) as { pedidoId?: unknown; cafeId?: unknown; nota?: unknown } | null;
  const { pedidoId, cafeId, nota } = dados ?? {};

  if (
    typeof pedidoId !== "number" ||
    typeof cafeId !== "number" ||
    typeof nota !== "number" ||
    !Number.isInteger(nota) ||
    nota < 1 ||
    nota > 5
  ) {
    return NextResponse.json({ mensagem: "Avaliação inválida." }, { status: 400 });
  }

  let resposta: Response;
  try {
    resposta = await fetch(`${apiUrl()}/api/v1/avaliacoes`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ pedidoId, cafeId, nota }),
      cache: "no-store",
    });
  } catch (erro) {
    console.error("[AVALIACAO] Não foi possível conectar ao back:", erro);
    return NextResponse.json({ mensagem: "Não foi possível conectar ao servidor." }, { status: 503 });
  }

  if (!resposta.ok) {
    const erro = (await resposta.json().catch(() => null)) as ErroDTO | null;
    const mensagem =
      resposta.status === 401 ? "Sua sessão expirou. Entre de novo." : (erro?.mensagem ?? "Não foi possível salvar a nota.");
    return NextResponse.json({ mensagem }, { status: resposta.status });
  }

  return NextResponse.json((await resposta.json()) as AvaliacaoDTO);
}

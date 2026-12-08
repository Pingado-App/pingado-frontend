import { NextResponse, type NextRequest } from "next/server";
import { apiUrl, COOKIE_REFRESH, COOKIE_TOKEN, opcoesCookie, REFRESH_MAX_AGE_SEGUNDOS } from "@/app/lib/api/config";
import type { TokenDTO } from "@/app/lib/api/dto";

/**
 * Roda antes de cada página. Renova a sessão sozinho:
 * o cookie do token expira junto com o JWT (60 min); se ele sumiu mas ainda existe o
 * refresh token (7 dias), pedimos um par novo ao back antes de a página carregar.
 */
export async function proxy(request: NextRequest) {
  const temToken = request.cookies.has(COOKIE_TOKEN);
  const refreshToken = request.cookies.get(COOKIE_REFRESH)?.value;

  if (temToken || !refreshToken) {
    return NextResponse.next();
  }

  try {
    const resposta = await fetch(`${apiUrl()}/api/v1/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    });

    if (!resposta.ok) {
      // Refresh inválido ou vencido: limpa e segue como visitante
      const saida = NextResponse.next();
      saida.cookies.delete(COOKIE_REFRESH);
      return saida;
    }

    const tokens = (await resposta.json()) as TokenDTO;

    // Coloca o token novo na requisição atual (para a página já carregar logada)...
    request.cookies.set(COOKIE_TOKEN, tokens.accessToken);
    request.cookies.set(COOKIE_REFRESH, tokens.refreshToken);
    const saida = NextResponse.next({ request: { headers: request.headers } });

    // ...e devolve os cookies novos para o navegador guardar
    saida.cookies.set(COOKIE_TOKEN, tokens.accessToken, opcoesCookie(tokens.expiraEmSegundos));
    saida.cookies.set(COOKIE_REFRESH, tokens.refreshToken, opcoesCookie(REFRESH_MAX_AGE_SEGUNDOS));
    return saida;
  } catch {
    // Back fora do ar: deixa a página carregar mesmo assim
    return NextResponse.next();
  }
}

export const config = {
  // Não roda em rotas da API do Next, arquivos estáticos e imagens
  matcher: ["/((?!api|_next/static|_next/image|images|favicon.ico).*)"],
};

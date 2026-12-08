import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { apiUrl, COOKIE_REFRESH, COOKIE_TOKEN } from "@/app/lib/api/config";

/** Logout: avisa o back para revogar o refresh token e apaga os cookies. */
export async function POST() {
  const loja = await cookies();
  const refreshToken = loja.get(COOKIE_REFRESH)?.value;

  if (refreshToken) {
    // Se o back estiver fora do ar, o logout no front acontece do mesmo jeito
    await fetch(`${apiUrl()}/api/v1/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    }).catch(() => undefined);
  }

  const saida = new NextResponse(null, { status: 204 });
  saida.cookies.delete(COOKIE_TOKEN);
  saida.cookies.delete(COOKIE_REFRESH);
  return saida;
}

/** Nomes dos cookies da sessão (httpOnly: o JavaScript do navegador não consegue ler). */
export const COOKIE_TOKEN = "pingado_token";
export const COOKIE_REFRESH = "pingado_refresh";

/** Validade do cookie do refresh token (o back usa 7 dias). */
export const REFRESH_MAX_AGE_SEGUNDOS = 60 * 60 * 24 * 7;

/**
 * Endereço do back, lido do .env.local (API_URL=http://localhost:8080).
 * Só existe no servidor: o navegador nunca fala direto com o Spring.
 */
export function apiUrl(): string {
  const url = process.env.API_URL?.trim().replace(/\/+$/, "");
  if (!url) {
    throw new Error("API_URL não está configurada. Crie o .env.local e reinicie o npm run dev.");
  }
  return url;
}

/** Opções de cookie usadas em toda a sessão. */
export function opcoesCookie(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

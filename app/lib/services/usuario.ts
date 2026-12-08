import "server-only";

import type { UsuarioDTO } from "@/app/lib/api/dto";
import { paraUsuario } from "@/app/lib/api/mappers";
import { getAutenticado } from "@/app/lib/api/servidor";
import type { Usuario } from "@/app/lib/types/usuario";

/**
 * Usuário da sessão atual, confirmado pelo back.
 * null quando não há ninguém logado (ou a sessão expirou).
 */
export async function buscarUsuarioLogado(): Promise<Usuario | null> {
  const dto = await getAutenticado<UsuarioDTO>("/api/v1/usuarios/me");
  return dto ? paraUsuario(dto) : null;
}

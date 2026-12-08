export type Perfil = "CLIENTE" | "PARCEIRO" | "ADMIN";

/** Usuário logado. */
export interface Usuario {
  id: number;
  nome: string;
  email: string;
  perfil: Perfil;
}

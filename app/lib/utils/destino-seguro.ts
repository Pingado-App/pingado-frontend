/**
 * Só aceita caminhos internos ("/assinaturas"), para ninguém usar o ?de= do login
 * para mandar o usuário para outro site depois de entrar.
 */
export function destinoSeguro(destino: string | null | undefined): string {
  return destino?.startsWith("/") && !destino.startsWith("//") ? destino : "/";
}

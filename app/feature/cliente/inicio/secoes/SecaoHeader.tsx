import { connection } from "next/server";
import { Header, type HeaderProps } from "@/app/components/organisms/header/Header";
import { buscarUsuarioLogado } from "@/app/lib/services/usuario";

/** Header com o usuário da sessão (nome + Sair) — ou o botão "Entrar" para visitantes. */
export async function SecaoHeader(props: Omit<HeaderProps, "usuario">) {
  await connection();

  const usuario = await buscarUsuarioLogado().catch(() => null);
  return <Header {...props} usuario={usuario} />;
}

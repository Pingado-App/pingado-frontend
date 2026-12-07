import { connection } from "next/server";
import { Container } from "@/app/components/atoms/container/Container";
import { ConviteAssinatura } from "@/app/components/organisms/convite-assinatura/ConviteAssinatura";
import { MinhaAssinatura } from "@/app/components/organisms/minha-assinatura/MinhaAssinatura";
import { buscarMinhaAssinatura } from "@/app/lib/services/assinatura";
import { buscarUsuarioLogado } from "@/app/lib/services/usuario";

/** Mostra a assinatura do cliente logado — ou um convite, se não houver o que mostrar. */
export async function SecaoMinhaAssinatura() {
  // Avisa o Next que esta seção depende da requisição (dados ao vivo da API),
  // então ela é buscada a cada acesso em vez de ser congelada no build
  await connection();

  try {
    const usuario = await buscarUsuarioLogado();

    if (!usuario) {
      return (
        <ConviteAssinatura
          titulo="Acompanhe sua assinatura"
          texto="Entre na sua conta para ver o plano, a próxima caixa e onde está o seu pedido."
          acao={{ href: "/login", rotulo: "Entrar" }}
        />
      );
    }

    const assinatura = await buscarMinhaAssinatura(usuario);

    if (!assinatura) {
      return (
        <ConviteAssinatura
          titulo={`Olá, ${usuario.nome.split(" ")[0]}.`}
          texto="Você ainda não assina o Pingado. Receba cafés especiais escolhidos a dedo todo mês."
          acao={{ href: "/monte-sua-caixa", rotulo: "Conhecer os planos" }}
        />
      );
    }

    // Só o primeiro nome na saudação
    return <MinhaAssinatura assinatura={{ ...assinatura, nomeCliente: assinatura.nomeCliente.split(" ")[0] }} />;
  } catch (erro) {
    console.error("[HOME] Erro ao buscar a assinatura:", erro);
    return (
      <ConviteAssinatura
        titulo="Não foi possível carregar sua assinatura"
        texto="Tente recarregar a página daqui a pouco."
      />
    );
  }
}

/** Esqueleto mostrado enquanto a API responde. */
export function SecaoMinhaAssinaturaCarregando() {
  return (
    <section aria-busy className="py-12 md:py-16">
      <Container largura="largo">
        <div className="h-56 animate-pulse rounded-2xl bg-creme-escuro" />
      </Container>
    </section>
  );
}

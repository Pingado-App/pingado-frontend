import Link from "next/link";
import { Container } from "@/app/components/atoms/container/Container";
import { Divider } from "@/app/components/atoms/divider/Divider";
import { Logo } from "@/app/components/atoms/logo/Logo";
import { Text } from "@/app/components/atoms/text/Text";

interface FooterLink {
  href: string;
  rotulo: string;
}

interface FooterColuna {
  titulo: string;
  links: FooterLink[];
}

const colunas: FooterColuna[] = [
  {
    titulo: "Assinatura",
    links: [
      { href: "/monte-sua-caixa", rotulo: "Monte sua caixa" },
      { href: "/assinaturas", rotulo: "Minhas Assinaturas" },
      { href: "/curadoria", rotulo: "Curadoria Mensal" },
      { href: "/presentear", rotulo: "Presentear" },
    ],
  },
  {
    titulo: "Descubra",
    links: [
      { href: "/quiz", rotulo: "Descubra seu café" },
      { href: "/guia-de-preparo", rotulo: "Guia de preparo" },
      { href: "/fazendas", rotulo: "Fazendas parceiras" },
      { href: "/origem", rotulo: "Nossa origem" },
    ],
  },
  {
    titulo: "Ajuda",
    links: [
      { href: "/perfil", rotulo: "Minha conta" },
      { href: "/pedidos", rotulo: "Meus pedidos" },
      { href: "/perguntas-frequentes", rotulo: "Perguntas frequentes" },
      { href: "/contato", rotulo: "Fale com a gente" },
    ],
  },
];

const linksLegais: FooterLink[] = [
  { href: "/termos", rotulo: "Termos de uso" },
  { href: "/privacidade", rotulo: "Privacidade" },
];

/**
 * Ano atual para o copyright.
 * Com cacheComponents ligado, o Next não deixa usar new Date() direto na pré-renderização:
 * o "use cache" guarda o resultado em cache e libera o uso.
 */
async function AnoAtual() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="bg-verde-escuro text-creme">
      <Container largura="largo" className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          {/* Marca */}
          <div className="max-w-xs space-y-4">
            <Logo href="/" tom="claro" tamanho="lg" />
            <Text tom="claro" className="text-creme/70">
              Cafés especiais brasileiros, escolhidos a dedo todo mês e entregues na sua casa.
            </Text>
            <Link
              href="/fazendas/seja-parceira"
              className="inline-block text-sm font-medium text-caramelo underline-offset-4 hover:underline"
            >
              Tem uma fazenda? Venda no Pingado →
            </Link>
          </div>

          {/* Colunas de links */}
          {colunas.map((coluna) => (
            <nav key={coluna.titulo} aria-label={coluna.titulo}>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-creme/50">
                {coluna.titulo}
              </h2>
              <ul className="space-y-3">
                {coluna.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-creme/85 transition-colors hover:text-caramelo">
                      {link.rotulo}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <Divider tom="claro" className="my-10" />

        <div className="flex flex-col gap-4 text-xs text-creme/50 md:flex-row md:items-center md:justify-between">
          <p>© <AnoAtual /> Pingado. Feito com café e paciência.</p>
          <ul className="flex gap-6">
            {linksLegais.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-creme">
                  {link.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}

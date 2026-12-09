import Link from "next/link";
import { Package } from "lucide-react";
import { IconButton } from "@/app/components/atoms/buttons/IconButton";
import { Container } from "@/app/components/atoms/container/Container";
import { Logo } from "@/app/components/atoms/logo/Logo";
import { NavLink } from "@/app/components/atoms/nav-link/NavLink";
import { BotaoSair } from "@/app/components/organisms/botao-sair/BotaoSair";
import { cn } from "@/app/lib/utils/cn";

const links = [
  { href: "/monte-sua-caixa", rotulo: "Monte sua caixa" },
  { href: "/assinaturas", rotulo: "Minhas Assinaturas" },
  { href: "/curadoria", rotulo: "Curadoria Mensal" },
];

export interface HeaderProps {
  /** "claro" = textos claros, para ficar por cima de imagens escuras (ex.: hero). */
  tom?: "escuro" | "claro";
  /** Fica por cima do conteúdo, sem fundo (usado no hero). */
  sobreposto?: boolean;
  /** Quantidade de pacotes na caixa. */
  pacotesNaCaixa?: number;
  /** Usuário logado. Sem ele, o header mostra o botão "Entrar". */
  usuario?: { nome: string } | null;
}

export function Header({ tom = "escuro", sobreposto = false, pacotesNaCaixa = 0, usuario }: HeaderProps) {
  const primeiroNome = usuario?.nome.split(" ")[0];

  return (
    <header className={cn("z-20 w-full", sobreposto ? "absolute inset-x-0 top-0" : "relative bg-creme")}>
      <Container largura="largo" className="flex h-20 items-center justify-between gap-6">
        <Logo href="/" tom={tom} />

        <nav aria-label="Menu principal" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} tom={tom}>
                  {link.rotulo}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <IconButton
            rotulo="Minha caixa"
            icone={<Package className="size-5" />}
            contador={pacotesNaCaixa}
            tom={tom}
          />

          {usuario ? (
            <>
              <span className={cn("ml-2 hidden text-sm sm:inline", tom === "claro" ? "text-creme/85" : "text-tinta")}>
                Olá, {primeiroNome}
              </span>
              <BotaoSair tom={tom} />
            </>
          ) : (
            <Link
              href="/login"
              className={cn(
                "ml-2 inline-flex h-9 items-center rounded-pill border px-4 text-sm font-medium transition-colors",
                tom === "claro"
                  ? "border-creme/40 text-creme hover:bg-creme/10"
                  : "border-verde text-verde hover:bg-verde/5",
              )}
            >
              Entrar
            </Link>
          )}
        </div>
      </Container>
    </header>
  );
}

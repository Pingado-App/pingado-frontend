import { ArrowRight, Package, User } from "lucide-react";
import { Badge } from "@/app/components/atoms/badge/Badge";
import { Button } from "@/app/components/atoms/buttons/Button";
import { IconButton } from "@/app/components/atoms/buttons/IconButton";
import { Container } from "@/app/components/atoms/container/Container";
import { Divider } from "@/app/components/atoms/divider/Divider";
import { Eyebrow } from "@/app/components/atoms/eyebrow/Eyebrow";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Logo } from "@/app/components/atoms/logo/Logo";
import { NavLink } from "@/app/components/atoms/nav-link/NavLink";
import { Text } from "@/app/components/atoms/text/Text";

/**
 * Vitrine dos componentes base (só para desenvolvimento).
 * Acesse em http://localhost:3000/design-system
 */
export default function ComponentesPage() {
  return (
    <main className="py-16">
      <Container className="space-y-14">
        <section className="space-y-3">
          <Eyebrow>Design system</Eyebrow>
          <Heading nivel={1}>Átomos do Pingado</Heading>
          <Text tom="suave">Componentes base usados em todas as telas.</Text>
        </section>

        <Divider />

        <section className="space-y-4">
          <Heading nivel={2} tamanho="md">Logo</Heading>
          <div className="flex items-center gap-8">
            <Logo tamanho="sm" />
            <Logo />
            <Logo tamanho="lg" />
            <div className="rounded-xl bg-verde p-4">
              <Logo tom="claro" />
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <Heading nivel={2} tamanho="md">Tipografia</Heading>
          <Heading nivel={3} tamanho="xl">Há 40 anos, a mesma terra.</Heading>
          <Heading nivel={3} tamanho="lg">Curadoria Mensal</Heading>
          <Heading nivel={3} tamanho="md">Café da semana</Heading>
          <Heading nivel={3} tamanho="sm">Fazenda Santa Rita</Heading>
          <Text tamanho="lg">Antes de chegar até você, uma longa história.</Text>
          <Text>Texto padrão de parágrafo.</Text>
          <Text tamanho="sm" tom="suave">Texto pequeno e suave.</Text>
        </section>

        <section className="space-y-4">
          <Heading nivel={2} tamanho="md">Botões</Heading>
          <div className="flex flex-wrap items-center gap-3">
            <Button>Monte sua caixa</Button>
            <Button variant="secundario">Assinar agora</Button>
            <Button variant="contorno" iconeDireita={<ArrowRight className="size-4" />}>
              Conhecer mais o café
            </Button>
            <Button variant="fantasma">Ver todos</Button>
            <Button carregando>Salvando</Button>
            <Button disabled>Desabilitado</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Pequeno</Button>
            <Button size="md">Médio</Button>
            <Button size="lg">Grande</Button>
          </div>
          <div className="flex items-center gap-2">
            <IconButton rotulo="Minha caixa" icone={<Package className="size-5" />} contador={3} />
            <IconButton rotulo="Perfil" icone={<User className="size-5" />} />
          </div>
        </section>

        <section className="space-y-4">
          <Heading nivel={2} tamanho="md">Badges</Heading>
          <div className="flex flex-wrap gap-2">
            <Badge>Chocolate</Badge>
            <Badge variant="verde">Norte do Paraná</Badge>
            <Badge variant="caramelo">Edição de dezembro</Badge>
            <Badge variant="escuro">86 pontos SCA</Badge>
          </div>
        </section>

        <section className="space-y-4 rounded-2xl bg-verde-escuro p-8">
          <Eyebrow tom="claro">Fundo escuro</Eyebrow>
          <Heading nivel={2} tamanho="md" className="text-creme">Versões claras</Heading>
          <nav className="flex gap-6">
            <NavLink href="/design-system" tom="claro">Monte sua caixa</NavLink>
            <NavLink href="/assinaturas" tom="claro">Minhas Assinaturas</NavLink>
            <NavLink href="/curadoria" tom="claro">Curadoria Mensal</NavLink>
          </nav>
          <Divider tom="claro" />
          <Text tom="claro">Texto claro sobre fundo verde.</Text>
          <Button variant="secundario">Conhecer a curadoria</Button>
        </section>
      </Container>
    </main>
  );
}

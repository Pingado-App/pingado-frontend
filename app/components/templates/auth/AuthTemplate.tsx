import Image from "next/image";
import type { ReactNode } from "react";
import { Logo } from "@/app/components/atoms/logo/Logo";

export interface AuthTemplateProps {
  children: ReactNode;
}

const pacotes = [
  { src: "/images/cafes/florada.webp", alt: "", giro: "-rotate-6 translate-y-4" },
  { src: "/images/cafes/legado.webp", alt: "", giro: "rotate-0 -translate-y-2 z-10" },
  { src: "/images/cafes/fogueira.webp", alt: "", giro: "rotate-6 translate-y-4" },
];

/**
 * Molde das telas de entrar e criar conta:
 * painel verde com a marca à esquerda (só no desktop) e o formulário à direita.
 */
export function AuthTemplate({ children }: AuthTemplateProps) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[1.05fr_1fr]">
      {/* Painel da marca */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-verde-escuro p-12 text-creme lg:flex">
        <Logo href="/" tom="claro" tamanho="md" />

        <div className="max-w-md space-y-5">
          <p className="font-display text-4xl leading-tight xl:text-5xl">
            Café especial brasileiro, escolhido a dedo todo mês.
          </p>
          <p className="text-creme/70">
            Acompanhe sua assinatura, monte sua caixa e descubra de onde vem cada xícara.
          </p>
        </div>

        {/* Três pacotes em leque, decorativos */}
        <div aria-hidden className="flex items-end gap-4">
          {pacotes.map((pacote) => (
            <div
              key={pacote.src}
              className={`relative size-32 overflow-hidden rounded-2xl shadow-2xl shadow-black/40 ring-1 ring-creme/10 xl:size-40 ${pacote.giro}`}
            >
              <Image src={pacote.src} alt={pacote.alt} fill sizes="160px" className="object-cover" />
            </div>
          ))}
        </div>

        {/* Brilho suave no canto */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-caramelo/10 blur-3xl"
        />
      </aside>

      {/* Formulário */}
      <main className="flex flex-col bg-creme px-6 py-10 sm:px-10">
        <div className="lg:hidden">
          <Logo href="/" tamanho="md" />
        </div>
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </main>
    </div>
  );
}

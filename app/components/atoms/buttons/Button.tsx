import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/app/lib/utils/cn";

type ButtonVariant = "primario" | "secundario" | "contorno" | "fantasma";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconeEsquerda?: ReactNode;
  iconeDireita?: ReactNode;
  larguraTotal?: boolean;
  carregando?: boolean;
}

const variantes: Record<ButtonVariant, string> = {
  primario: "bg-verde text-creme hover:bg-verde-escuro",
  secundario: "bg-caramelo text-tinta hover:bg-caramelo-escuro",
  contorno: "border border-current bg-transparent hover:bg-tinta/5",
  fantasma: "bg-transparent hover:bg-tinta/5",
};

const tamanhos: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-6 text-base gap-2",
  lg: "h-14 px-8 text-lg gap-2.5",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primario",
      size = "md",
      iconeEsquerda,
      iconeDireita,
      larguraTotal = false,
      carregando = false,
      disabled,
      className,
      children,
      type = "button",
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      type={type}
      disabled={disabled || carregando}
      aria-busy={carregando || undefined}
      className={cn(
        "inline-flex items-center justify-center rounded-pill font-medium transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramelo",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantes[variant],
        tamanhos[size],
        larguraTotal && "w-full",
        className,
      )}
      {...props}
    >
      {carregando ? (
        <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
      ) : (
        iconeEsquerda
      )}
      {children}
      {!carregando && iconeDireita}
    </button>
  ),
);

Button.displayName = "Button";

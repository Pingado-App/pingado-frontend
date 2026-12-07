import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/app/lib/utils/cn";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Texto lido por leitores de tela (obrigatório, o botão não tem texto visível). */
  rotulo: string;
  icone: ReactNode;
  /** Número exibido no canto (ex.: quantidade de pacotes na caixa). */
  contador?: number;
  tom?: "claro" | "escuro";
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ rotulo, icone, contador, tom = "escuro", className, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      aria-label={rotulo}
      title={rotulo}
      className={cn(
        "relative inline-flex size-10 items-center justify-center rounded-full transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramelo",
        tom === "escuro" ? "text-tinta hover:bg-tinta/5" : "text-creme hover:bg-creme/10",
        className,
      )}
      {...props}
    >
      {icone}
      {contador !== undefined && contador > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-pill bg-caramelo px-1 text-xs font-semibold text-tinta">
          {contador > 9 ? "9+" : contador}
        </span>
      )}
    </button>
  ),
);

IconButton.displayName = "IconButton";

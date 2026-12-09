import type { ReactNode } from "react";
import { cn } from "@/app/lib/utils/cn";

export interface FormFieldProps {
  /** id do input — liga o rótulo e as mensagens ao campo. */
  id: string;
  rotulo: string;
  /** Texto de ajuda abaixo do campo (some quando há erro). */
  dica?: string;
  erro?: string;
  /** Aparece ao lado do rótulo (ex.: "Opcional" ou um link). */
  extra?: ReactNode;
  className?: string;
  /** O campo em si (Input, PasswordField...). */
  children: ReactNode;
}

/** Rótulo + campo + dica/erro, sempre com o mesmo espaçamento. */
export function FormField({ id, rotulo, dica, erro, extra, className, children }: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-tinta">
          {rotulo}
        </label>
        {extra}
      </div>

      {children}

      {erro ? (
        <p id={`${id}-erro`} role="alert" className="text-xs text-erro">
          {erro}
        </p>
      ) : (
        dica && (
          <p id={`${id}-dica`} className="text-xs text-cinza">
            {dica}
          </p>
        )
      )}
    </div>
  );
}

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/app/lib/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Deixa a borda vermelha quando o campo tem erro. */
  invalido?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ invalido, className, ...props }, ref) => (
  <input
    ref={ref}
    aria-invalid={invalido || undefined}
    className={cn(
      "h-11 w-full rounded-xl border bg-creme px-4 text-sm text-tinta placeholder:text-cinza transition-colors",
      "focus:border-verde focus:outline-none focus:ring-2 focus:ring-verde/20",
      invalido ? "border-erro" : "border-borda",
      className,
    )}
    {...props}
  />
));

Input.displayName = "Input";

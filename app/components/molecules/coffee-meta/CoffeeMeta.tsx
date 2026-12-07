import { cn } from "@/app/lib/utils/cn";

export interface CoffeeMetaItem {
  rotulo: string;
  valor: string;
}

export interface CoffeeMetaProps {
  itens: CoffeeMetaItem[];
  tom?: "escuro" | "claro";
  className?: string;
}

/** Linha de informações técnicas do café (origem, torra, pontuação...). */
export function CoffeeMeta({ itens, tom = "escuro", className }: CoffeeMetaProps) {
  return (
    <dl
      className={cn(
        "flex flex-wrap gap-x-8 gap-y-4 border-t pt-5",
        tom === "escuro" ? "border-borda" : "border-creme/20",
        className,
      )}
    >
      {itens.map((item) => (
        <div key={item.rotulo} className="space-y-1">
          <dt
            className={cn(
              "text-[11px] font-semibold uppercase tracking-[0.18em]",
              tom === "escuro" ? "text-cinza" : "text-creme/60",
            )}
          >
            {item.rotulo}
          </dt>
          <dd className={cn("font-display text-lg", tom === "escuro" ? "text-tinta" : "text-creme")}>{item.valor}</dd>
        </div>
      ))}
    </dl>
  );
}

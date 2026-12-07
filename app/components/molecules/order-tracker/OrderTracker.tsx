import type { EtapaPedido } from "@/app/lib/types/assinatura";
import { cn } from "@/app/lib/utils/cn";

interface OrderTrackerProps {
  etapaAtual: EtapaPedido;
  className?: string;
}

// 1. Lista fixa com as etapas na ordem em que acontecem
const etapas: EtapaPedido[] = ["SEPARANDO", "ENVIADO", "ENTREGUE"];

// Texto exibido para cada etapa
const rotulos: Record<EtapaPedido, string> = {
  SEPARANDO: "Separando",
  ENVIADO: "Enviado",
  ENTREGUE: "Entregue",
};

/** Progresso do pedido em três barras: Separando → Enviado → Entregue. */
export function OrderTracker({ etapaAtual, className }: OrderTrackerProps) {
  // 2. Posição da etapa atual na lista (SEPARANDO = 0, ENVIADO = 1, ENTREGUE = 2)
  const indiceAtual = etapas.indexOf(etapaAtual);

  return (
    <ol className={cn("flex gap-3", className)} aria-label="Andamento do pedido">
      {/* 3. Para cada etapa, compara a posição dela com a posição atual */}
      {etapas.map((etapa, indice) => {
        const concluida = indice <= indiceAtual;
        const ehAtual = indice === indiceAtual;

        return (
          <li key={etapa} aria-current={ehAtual ? "step" : undefined} className="flex-1 space-y-2">
            {/* Barra: grossa e verde quando a etapa já foi alcançada */}
            <span
              aria-hidden
              className={cn("block rounded-full", concluida ? "h-[3px] bg-verde" : "h-0.5 bg-borda")}
            />

            {/* Bolinha (cheia ou vazia) + nome da etapa */}
            <span className="flex items-center gap-1.5 text-xs text-tinta">
              <span
                aria-hidden
                className={cn(
                  "size-2 rounded-full",
                  concluida ? "bg-verde" : "border border-cinza bg-transparent",
                )}
              />
              {rotulos[etapa]}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

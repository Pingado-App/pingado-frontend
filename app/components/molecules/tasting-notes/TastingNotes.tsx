import { Badge } from "@/app/components/atoms/badge/Badge";
import { cn } from "@/app/lib/utils/cn";

export interface TastingNotesProps {
  notas: string[];
  tom?: "escuro" | "claro";
  className?: string;
}

/** Lista de notas sensoriais do café em forma de badges. */
export function TastingNotes({ notas, tom = "escuro", className }: TastingNotesProps) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label="Notas sensoriais">
      {notas.map((nota) => (
        <li key={nota}>
          <Badge
            variant={tom === "escuro" ? "caramelo" : "neutro"}
            className={cn(tom === "claro" && "border border-creme/25 bg-creme/10 text-creme backdrop-blur-sm")}
          >
            {nota}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

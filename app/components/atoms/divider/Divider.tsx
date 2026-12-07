import { cn } from "@/app/lib/utils/cn";

export interface DividerProps {
  tom?: "escuro" | "claro";
  className?: string;
}

export function Divider({ tom = "escuro", className }: DividerProps) {
  return <hr className={cn("border-0 border-t", tom === "escuro" ? "border-borda" : "border-creme/20", className)} />;
}

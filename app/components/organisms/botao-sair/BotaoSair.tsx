"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconButton } from "@/app/components/atoms/buttons/IconButton";

export interface BotaoSairProps {
  tom?: "escuro" | "claro";
}

/** Encerra a sessão: apaga os cookies (rota /api/auth/logout) e recarrega a página como visitante. */
export function BotaoSair({ tom = "escuro" }: BotaoSairProps) {
  const router = useRouter();
  const [saindo, setSaindo] = useState(false);

  async function sair() {
    setSaindo(true);
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => undefined);
    router.refresh();
    setSaindo(false);
  }

  return (
    <IconButton
      rotulo="Sair"
      icone={<LogOut className="size-5" />}
      tom={tom}
      onClick={sair}
      disabled={saindo}
    />
  );
}

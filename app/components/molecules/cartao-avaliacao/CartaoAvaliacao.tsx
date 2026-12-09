"use client";

import { useState } from "react";
import Image from "next/image";
import { Coffee } from "lucide-react";
import { Heading } from "@/app/components/atoms/heading/Heading";
import { Text } from "@/app/components/atoms/text/Text";
import { EstrelasAvaliacao } from "@/app/components/molecules/estrelas-avaliacao/EstrelasAvaliacao";
import type { ItemParaAvaliar } from "@/app/lib/types/avaliacao";

export interface CartaoAvaliacaoProps {
  pedidoId: number;
  item: ItemParaAvaliar;
}

const textosNota: Record<number, string> = {
  1: "Não foi pra mim",
  2: "Poderia ser melhor",
  3: "Gostei",
  4: "Gostei muito",
  5: "Amei!",
};

/**
 * Card de um café recebido: foto, nome, quantidade e as estrelas.
 * A nota aparece na hora (otimista); se o back recusar, volta para a anterior e mostra o erro.
 */
export function CartaoAvaliacao({ pedidoId, item }: CartaoAvaliacaoProps) {
  const { cafe, quantidade } = item;
  const [nota, setNota] = useState<number | null>(item.nota);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function avaliar(novaNota: number) {
    const anterior = nota;
    setNota(novaNota);
    setErro(null);
    setSalvando(true);

    try {
      const resposta = await fetch("/api/avaliacoes", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pedidoId, cafeId: cafe.id, nota: novaNota }),
      });
      if (!resposta.ok) {
        const corpo = (await resposta.json().catch(() => null)) as { mensagem?: string } | null;
        throw new Error(corpo?.mensagem ?? "Não foi possível salvar a nota.");
      }
    } catch (e) {
      setNota(anterior);
      setErro(e instanceof Error ? e.message : "Não foi possível salvar a nota.");
    } finally {
      setSalvando(false);
    }
  }

  const legenda = erro ?? (nota ? textosNota[nota] : "Toque para avaliar");

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-creme">
      {/* Foto do pacote */}
      <div className="relative aspect-[4/3] overflow-hidden bg-creme-escuro/60">
        {cafe.imagemPacote ? (
          <Image
            src={cafe.imagemPacote}
            alt={`Pacote do café ${cafe.nome}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-cafe/30">
            <Coffee className="size-14" strokeWidth={1.25} aria-hidden />
          </div>
        )}
      </div>

      {/* Nome, quantidade e estrelas */}
      <div className="flex flex-1 flex-col items-center gap-3 px-6 pb-7 pt-6 text-center">
        <div className="space-y-1">
          <Heading nivel={3} tamanho="sm" className="text-cafe">
            {cafe.nome}
          </Heading>
          <Text tamanho="sm" tom="suave">
            {quantidade} {quantidade === 1 ? "pacote" : "pacotes"} · {cafe.pesoGramas} g
          </Text>
        </div>

        <EstrelasAvaliacao nota={nota} onAvaliar={avaliar} rotulo={cafe.nome} desabilitado={salvando} />

        <Text
          as="span"
          tamanho="xs"
          aria-live="polite"
          className={erro ? "font-medium text-erro" : nota ? "font-medium text-caramelo-escuro" : "text-cinza"}
        >
          {legenda}
        </Text>
      </div>
    </article>
  );
}

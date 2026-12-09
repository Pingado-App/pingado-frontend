"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/app/lib/utils/cn";

export interface FotoFazendaProps {
  src: string | null;
  alt: string;
  /** Muda as cores da ilustração, para os cards não ficarem iguais. */
  variacao?: number;
  className?: string;
}

/** Paletas da ilustração (céu, morro do fundo, morro da frente, fileiras de café). */
const paletas = [
  ["#e9dfd0", "#3e6b55", "#1f3a2e", "#14261e"],
  ["#e4e8cf", "#cfd8a3", "#3e4a30", "#2e3824"],
  ["#efe1c8", "#c8893b", "#3e6b55", "#1f3a2e"],
];

/** Ilustração de morros com fileiras de café, usada quando a fazenda ainda não tem foto. */
function PaisagemIlustrada({ variacao = 0 }: { variacao?: number }) {
  const [ceu, fundo, frente, fileiras] = paletas[variacao % paletas.length];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden>
      <rect width="400" height="300" fill={ceu} />
      <circle cx="300" cy="80" r="34" fill="#c8893b" opacity="0.55" />
      <path d="M0 170 C 80 120, 160 140, 230 160 S 360 120, 400 140 V300 H0 Z" fill={fundo} />
      <path d="M0 215 C 90 180, 200 200, 270 215 S 380 190, 400 200 V300 H0 Z" fill={frente} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M-10 ${240 + i * 14} C 110 ${222 + i * 14}, 250 ${238 + i * 14}, 410 ${226 + i * 14}`}
          stroke={fileiras}
          strokeWidth="5"
          strokeDasharray="2 9"
          strokeLinecap="round"
          fill="none"
        />
      ))}
    </svg>
  );
}

/**
 * Foto da paisagem da fazenda. Se não houver foto (ou o arquivo não carregar),
 * mostra uma ilustração no lugar, em vez de um ícone de imagem quebrada.
 */
export function FotoFazenda({ src, alt, variacao = 0, className }: FotoFazendaProps) {
  const [falhou, setFalhou] = useState(false);
  const imagem = useRef<HTMLImageElement>(null);

  // A imagem pode falhar antes do React "acordar" no navegador; aqui conferimos isso
  useEffect(() => {
    const el = imagem.current;
    if (el && el.complete && el.naturalWidth === 0) setFalhou(true);
  }, []);

  return (
    <div className={cn("relative overflow-hidden bg-creme-escuro", className)}>
      {src && !falhou ? (
        // eslint-disable-next-line @next/next/no-img-element -- precisa do onError para cair na ilustração
        <img
          ref={imagem}
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFalhou(true)}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div role="img" aria-label={alt} className="size-full">
          <PaisagemIlustrada variacao={variacao} />
        </div>
      )}
    </div>
  );
}

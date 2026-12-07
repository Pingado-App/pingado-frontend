import type { Cafe } from "@/app/lib/types/cafe";

/** Dados estáticos do café da semana — trocar pela chamada à API quando o endpoint existir. */
export const cafeDaSemanaMock: Cafe = {
  id: 1,
  nome: "Legado",
  descricao:
    "Encorpado e doce, com final longo de chocolate. Um café para tomar devagar, do jeito que se fazia na fazenda.",
  origem: "Matas de Minas",
  regiao: "Minas Gerais",
  torra: "Média",
  notasSensoriais: ["Chocolate", "Caramelo", "Nozes"],
  pontuacao: 86,
  pesoGramas: 250,
  imagemPacote: "/images/cafes/legado.webp",
  edicao: "Edição de dezembro",
};

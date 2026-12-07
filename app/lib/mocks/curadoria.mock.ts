import type { Curadoria } from "@/app/lib/types/curadoria";

/** Dados estáticos da curadoria — trocar pela chamada à API quando o endpoint existir. */
export const curadoriaMock: Curadoria = {
  id: 12,
  mes: 12,
  ano: 2026,
  titulo: "O sabor de dezembro",
  descricao:
    "Selecionamos três cafés especiais para diferentes momentos do dia. Da primeira xícara da manhã ao último café depois da ceia, cada um tem sua própria maneira de surpreender.",
  textoChamada: "Ver curadoria completa",
  cafes: [
    {
      id: 2,
      nome: "Florada",
      descricao: "Leve e perfumado, para quem gosta de café delicado.",
      origem: "Matas de Minas",
      regiao: "Minas Gerais",
      torra: "Clara",
      notasSensoriais: ["Jasmim", "Mel", "Chá branco"],
      pontuacao: 87,
      pesoGramas: 250,
      imagemPacote: "/images/cafes/florada.webp",
      edicao: "Edição de dezembro",
    },
    {
      id: 3,
      nome: "Serra Neblina",
      descricao: "Doce e equilibrado, nascido no frio da serra.",
      origem: "Mantiqueira de Minas",
      regiao: "Minas Gerais",
      torra: "Média-clara",
      notasSensoriais: ["Caramelo", "Cacau", "Mel"],
      pontuacao: 86,
      pesoGramas: 250,
      imagemPacote: "/images/cafes/serra-neblina.webp",
      edicao: "Edição de dezembro",
    },
    {
      id: 4,
      nome: "Fogueira",
      descricao: "Intenso e aconchegante, com final de rapadura.",
      origem: "Sul de Minas",
      regiao: "Minas Gerais",
      torra: "Média-escura",
      notasSensoriais: ["Chocolate amargo", "Canela", "Rapadura"],
      pontuacao: 85,
      pesoGramas: 250,
      imagemPacote: "/images/cafes/fogueira.webp",
      edicao: "Edição de dezembro",
    },
  ],
};

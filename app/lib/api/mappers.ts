import type {
  AssinaturaDTO,
  CafeDaSemanaDTO,
  CaixaParaAvaliarDTO,
  CafeResumoDTO,
  CuradoriaDTO,
  NivelTorraDTO,
  PedidoResumoDTO,
  UsuarioDTO,
} from "@/app/lib/api/dto";
import type { Assinatura, EtapaPedido, PedidoAtual } from "@/app/lib/types/assinatura";
import type { CaixaParaAvaliar } from "@/app/lib/types/avaliacao";
import type { Cafe, CafeDaSemana } from "@/app/lib/types/cafe";
import type { Curadoria } from "@/app/lib/types/curadoria";
import type { FazendaParceira } from "@/app/lib/types/fazenda";
import type { Usuario } from "@/app/lib/types/usuario";

/*
 * Conversores: transformam o formato da API no formato que os componentes usam.
 * Se o back mudar um nome de campo, só este arquivo precisa mudar.
 */

const torras: Record<NivelTorraDTO, Cafe["torra"]> = {
  CLARA: "Clara",
  MEDIA_CLARA: "Média-clara",
  MEDIA: "Média",
  MEDIA_ESCURA: "Média-escura",
  ESCURA: "Escura",
};

export function paraCafe(dto: CafeResumoDTO, descricao?: string | null): Cafe {
  return {
    id: dto.id,
    nome: dto.nome,
    slug: dto.slug,
    descricao: descricao ?? undefined,
    fazenda: dto.fazenda.nome,
    origem: dto.fazenda.regiao,
    regiao: dto.fazenda.estado,
    torra: torras[dto.nivelTorra],
    notasSensoriais: dto.notas.map((nota) => nota.nome),
    pontuacao: dto.pontuacaoSca != null ? Number(dto.pontuacaoSca) : null,
    pesoGramas: dto.pesoGramas,
    precoPacote: Number(dto.precoPacote),
    imagemPacote: dto.fotoCapa,
    emEstoque: dto.emEstoque,
  };
}

export function paraCafeDaSemana(dto: CafeDaSemanaDTO): CafeDaSemana {
  return {
    semanaInicio: dto.semanaInicio,
    cafe: paraCafe(dto.cafe, dto.textoDestaque),
  };
}

export function paraCuradoria(dto: CuradoriaDTO): Curadoria {
  const [ano, mes] = dto.mesReferencia.split("-").map(Number);
  return {
    id: dto.id,
    mes,
    ano,
    titulo: dto.tema,
    fala: dto.textoCurador,
    autorFala: dto.autorFala?.trim() || "Equipe Pingado",
    imagemCapa: dto.imagemCapaUrl,
    cafes: dto.cafes.map((cafe) => paraCafe(cafe)),
  };
}

/** O back tem mais status que o rastreio mostra: agrupamos em 3 etapas. */
function paraEtapa(status: PedidoResumoDTO["status"]): EtapaPedido | null {
  switch (status) {
    case "PAGO":
    case "EM_PREPARACAO":
      return "SEPARANDO";
    case "ENVIADO":
      return "ENVIADO";
    case "ENTREGUE":
      return "ENTREGUE";
    default:
      // AGUARDANDO_PAGAMENTO e CANCELADO não aparecem no rastreio
      return null;
  }
}

export function paraPedidoAtual(dto: PedidoResumoDTO): PedidoAtual | undefined {
  const etapa = paraEtapa(dto.status);
  return etapa ? { id: dto.id, numero: dto.numero, etapa } : undefined;
}

export function paraAssinatura(
  dto: AssinaturaDTO,
  nomeCliente: string,
  pedido?: PedidoResumoDTO,
): Assinatura {
  return {
    id: dto.id,
    nomeCliente,
    plano: dto.plano.nome,
    pacotesPorCaixa: dto.plano.quantidadePacotes,
    status: dto.status,
    proximaRenovacao: dto.proximaRenovacao,
    pedidoAtual: pedido ? paraPedidoAtual(pedido) : undefined,
  };
}

export function paraUsuario(dto: UsuarioDTO): Usuario {
  return { id: dto.id, nome: dto.nome, email: dto.email, perfil: dto.perfil };
}

export function paraCaixaParaAvaliar(dto: CaixaParaAvaliarDTO): CaixaParaAvaliar {
  // "2026-11-28T14:03:00" -> 11
  const mes = dto.entregueEm ? Number(dto.entregueEm.slice(5, 7)) : null;
  return {
    pedidoId: dto.pedidoId,
    mes: mes && mes >= 1 && mes <= 12 ? mes : null,
    quantidadePacotes: dto.quantidadePacotes,
    itens: dto.itens.map((item) => ({ cafe: paraCafe(item.cafe), quantidade: item.quantidade, nota: item.nota })),
  };
}

/**
 * Fazendas dos cafés da curadoria, sem repetir (a primeira ocorrência define o café "na sua xícara").
 * As parceiras vêm antes das fazendas da casa.
 */
export function paraFazendasParceiras(cafes: CafeResumoDTO[]): FazendaParceira[] {
  const porSlug = new Map<string, FazendaParceira & { daCasa: boolean }>();

  for (const cafe of cafes) {
    const f = cafe.fazenda;
    if (porSlug.has(f.slug)) continue;
    porSlug.set(f.slug, {
      id: f.id,
      nome: f.nome,
      slug: f.slug,
      cidade: f.cidade,
      regiao: f.regiao,
      estado: f.estado,
      fotoUrl: f.fotoUrl,
      cafeNaXicara: cafe.nome,
      daCasa: f.daCasa,
    });
  }

  return [...porSlug.values()]
    .sort((a, b) => Number(a.daCasa) - Number(b.daCasa))
    .map(({ daCasa: _daCasa, ...fazenda }) => fazenda);
}

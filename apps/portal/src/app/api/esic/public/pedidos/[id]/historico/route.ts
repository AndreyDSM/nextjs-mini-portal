// /api/esic/public/pedidos/[id]/historico
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";

export async function GET(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const { id: pedidoId } = await context.params;

    const pedido = await prisma.esicPedido.findFirst({
      where: { id: pedidoId, clienteId }
    });

    if (!pedido) {
      return NextResponse.json({
        sucesso: false,
        erro: "PEDIDO_NAO_ENCONTRADO_OU_FORA_DO_TENANT"
      }, { status: 404 });
    }

    const mensagens = await prisma.esicMensagem.findMany({
      where: { pedidoId },
      orderBy: { dataCriacao: "asc" }
    }).then(list =>
      list.map(m => ({
        tipo: m.tipo,
        texto: m.texto,
        data: m.dataCriacao
      }))
    );

    const respostas = await prisma.esicResposta.findMany({
      where: { pedidoId },
      orderBy: { enviadoEm: "asc" }
    }).then(list =>
      list.map(r => ({
        tipo: "RESPOSTA_FINAL",
        texto: r.texto,
        data: r.enviadoEm
      }))
    );

    const recebido = [{
      tipo: "RECEBIDO",
      texto: "Pedido recebido pelo órgão.",
      data: pedido.dataCriacao
    }];

    const prorrogacao = pedido.prorrogado
      ? [{
          tipo: "PRORROGACAO",
          texto: pedido.justificativaProrrogacao,
          data: pedido.updatedAt
        }]
      : [];

    const negativa = pedido.negado
      ? [{
          tipo: "NEGACAO",
          texto: pedido.justificativaNegativa,
          baseLegal: pedido.baseLegalNegativa,
          data: pedido.updatedAt
        }]
      : [];

    // 🔵 ENCERRAMENTO (NOVO)
    const encerramento = pedido.status === "ENCERRADO" && pedido.dataEncerramento
      ? [{
          tipo: "ENCERRAMENTO",
          texto: "Pedido encerrado pelo órgão.",
          data: pedido.dataEncerramento
        }]
      : [];

    const historico = [
      ...recebido,
      ...mensagens,
      ...respostas,
      ...prorrogacao,
      ...negativa,
      ...encerramento
    ].sort((a, b) => new Date(a.data).getTime() - new Date(b.data).getTime());

    return NextResponse.json({ sucesso: true, historico });

  } catch (e: any) {
    return NextResponse.json({ sucesso: false, erro: e.message }, { status: 500 });
  }
}

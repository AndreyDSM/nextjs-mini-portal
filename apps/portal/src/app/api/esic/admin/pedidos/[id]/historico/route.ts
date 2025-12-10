// /api/esic/admin/pedidos/[id]/historico
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function GET(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const { id: pedidoId } = await context.params;

    const pedido = await prisma.esicPedido.findFirst({
      where: { id: pedidoId, clienteId }
    });

    if (!pedido) {
      return NextResponse.json({ sucesso: false, erro: "PEDIDO_NAO_ENCONTRADO" }, { status: 404 });
    }

    // 🔵 Mensagens
    const mensagens = await prisma.esicMensagem.findMany({
      where: { pedidoId },
      orderBy: { dataCriacao: "asc" }
    }).then(list =>
      list.map(m => ({
        tipo: m.tipo,
        texto: m.texto,
        dataCriacao: m.dataCriacao
      }))
    );

    // 🔵 Respostas finais
    const respostas = await prisma.esicResposta.findMany({
      where: { pedidoId },
      orderBy: { enviadoEm: "asc" }
    }).then(list =>
      list.map(r => ({
        tipo: "RESPOSTA_FINAL",
        texto: r.texto,
        dataCriacao: r.enviadoEm
      }))
    );

    // 🔵 Recebimento
    const recebido = [{
      tipo: "RECEBIDO",
      texto: "Pedido recebido pelo sistema.",
      dataCriacao: pedido.dataCriacao
    }];

    // 🔵 Prorrogação
    const prorrogacao = pedido.prorrogado
      ? [{
          tipo: "PRORROGACAO",
          justificativa: pedido.justificativaProrrogacao,
          dataCriacao: pedido.updatedAt
        }]
      : [];

    // 🔵 Negativa
    const negativa = pedido.negado
      ? [{
          tipo: "NEGACAO",
          justificativa: pedido.justificativaNegativa,
          baseLegal: pedido.baseLegalNegativa,
          dataCriacao: pedido.updatedAt
        }]
      : [];

    // 🔵 ENCERRAMENTO (NOVO)
    const encerramento = pedido.status === "ENCERRADO" && pedido.dataEncerramento
      ? [{
          tipo: "ENCERRAMENTO",
          texto: "Pedido encerrado pelo órgão.",
          dataCriacao: pedido.dataEncerramento
        }]
      : [];

    // 🔵 Unificação
    const historico = [
      ...recebido,
      ...mensagens,
      ...respostas,
      ...prorrogacao,
      ...negativa,
      ...encerramento
    ].sort((a, b) =>
      new Date(a.dataCriacao).getTime() -
      new Date(b.dataCriacao).getTime()
    );

    return NextResponse.json({ sucesso: true, historico });

  } catch (err: any) {
    console.error("ERRO HISTORICO ADMIN:", err);
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

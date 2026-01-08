import { NextRequest, NextResponse } from "next/server";
import { prisma, AlmoxarifadoStatusRequisicao, AlmoxarifadoTipoMovimento } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId, usuarioId } = tenant;
    const { id } = await context.params;

    await prisma.$transaction(async (tx) => {
      const requisicao = await tx.almoxarifadoRequisicao.findFirst({
        where: {
          id,
          clienteId,
          status: AlmoxarifadoStatusRequisicao.APROVADA,
        },
        include: { itens: true },
      });
    
      if (!requisicao) {
        throw new Error("REQUISICAO_INVALIDA");
      }
    
      for (const item of requisicao.itens) {
        const estoque = await tx.almoxarifadoEstoque.findUnique({
          where: {
            itemId_localId: {
              itemId: item.itemId,
              localId: item.localId,
            },
          },
        });
    
        if (!estoque || estoque.quantidade < item.quantidade) {
          throw new Error("ESTOQUE_INSUFICIENTE");
        }
    
        const novoSaldo = estoque.quantidade - item.quantidade;
    
        await tx.almoxarifadoEstoque.update({
          where: { id: estoque.id },
          data: { quantidade: novoSaldo },
        });
    
        await tx.almoxarifadoMovimento.create({
          data: {
            clienteId,
            itemId: item.itemId,
            localId: item.localId,
            tipo: AlmoxarifadoTipoMovimento.SAIDA,
            quantidade: item.quantidade,
            saldoApos: novoSaldo,
            observacao: "Atendimento de requisição",
            usuarioId,
          },
        });
      }
    
      await tx.almoxarifadoRequisicao.update({
        where: { id },
        data: {
          status: AlmoxarifadoStatusRequisicao.ATENDIDA,
          usuarioId,
        },
      });
    });
    

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 400 }
    );
  }
}

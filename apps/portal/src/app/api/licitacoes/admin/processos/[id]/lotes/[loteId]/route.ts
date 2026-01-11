import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

/**
 * PATCH - Atualizar lote
 */
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ loteId: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { loteId } = await context.params;
    const body = await req.json();

    const lote = await prisma.licitacaoLote.findFirst({
      where: {
        id: loteId,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
    });

    if (!lote) {
      return NextResponse.json(
        { sucesso: false, erro: "Lote não encontrado." },
        { status: 404 }
      );
    }

    const atualizado = await prisma.licitacaoLote.update({
      where: { id: loteId },
      data: {
        descricao: body.descricao ?? lote.descricao,
        valorEstimado: body.valorEstimado ?? lote.valorEstimado,
      },
    });

    return NextResponse.json({ sucesso: true, data: atualizado });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

/**
 * DELETE - Soft delete do lote
 */
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ loteId: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { loteId } = await context.params;

    const lote = await prisma.licitacaoLote.findFirst({
      where: {
        id: loteId,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
    });

    if (!lote) {
      return NextResponse.json(
        { sucesso: false, erro: "Lote não encontrado." },
        { status: 404 }
      );
    }

    await prisma.licitacaoLote.update({
      where: { id: loteId },
      data: {
        ativo: false,
        excluidoEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

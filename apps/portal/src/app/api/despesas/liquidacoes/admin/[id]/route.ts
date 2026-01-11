import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

/**
 * ============================
 * SCHEMA — ATUALIZAÇÃO
 * ============================
 */
const updateSchema = z.object({
  empenhoId: z.string().uuid().optional(),
  credorId: z.string().uuid().optional(),
  dataLiquidacao: z.coerce.date().optional(),
  valorLiquidado: z.coerce.number().positive().optional(),
  descricao: z.string().optional(),
});

/**
 * ============================
 * GET — DETALHE DA LIQUIDAÇÃO
 * ============================
 */
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId } = auth; 
  const { id } = await context.params;

  const liquidacao = await prisma.liquidacao.findFirst({
    where: {
      id,
      clienteId,
      excluidoEm: null,
    },
    include: {
      Empenho: true,
      Credor: {
        include: { pessoa: true },
      },
    },
  });

  if (!liquidacao) {
    return NextResponse.json(
      { sucesso: false, erro: "LIQUIDACAO_NAO_ENCONTRADA" },
      { status: 404 }
    );
  }

  return NextResponse.json({ sucesso: true, data: liquidacao });
}

/**
 * ============================
 * PUT — ATUALIZAR LIQUIDAÇÃO
 * ============================
 */
export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId } = auth; 
  const { id } = await context.params;

  const body = updateSchema.parse(await req.json());

  const result = await prisma.liquidacao.updateMany({
    where: {
      id,
      clienteId,
      excluidoEm: null,
    },
    data: body,
  });

  if (result.count === 0) {
    return NextResponse.json(
      { sucesso: false, erro: "LIQUIDACAO_NAO_ENCONTRADA" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    sucesso: true,
    mensagem: "Liquidação atualizada com sucesso.",
  });
}

/**
 * ============================
 * DELETE — SOFT DELETE
 * ============================
 */
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId } = auth; 
  const { id } = await context.params;

  const result = await prisma.liquidacao.updateMany({
    where: {
      id,
      clienteId,
      excluidoEm: null,
    },
    data: {
      excluidoEm: new Date(),
    },
  });

  if (result.count === 0) {
    return NextResponse.json(
      { sucesso: false, erro: "LIQUIDACAO_NAO_ENCONTRADA" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    sucesso: true,
    mensagem: "Liquidação excluída com sucesso.",
  });
}

import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const createSchema = z.object({
  empenhoId: z.string().uuid(),
  credorId: z.string().uuid(),
  dataLiquidacao: z.coerce.date(),
  valorLiquidado: z.coerce.number().positive(),
  descricao: z.string().optional(),
});

/**
 * ============================
 * GET — LISTAR LIQUIDAÇÕES
 * ============================
 */
export async function GET(req: NextRequest) {
  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId } = auth; 

  const liquidacoes = await prisma.liquidacao.findMany({
    where: {
      clienteId,
      excluidoEm: null,
    },
    orderBy: { criadoEm: "desc" },
  });

  return NextResponse.json({ sucesso: true, data: liquidacoes });
}

/**
 * ============================
 * POST — CRIAR LIQUIDAÇÃO
 * ============================
 */
export async function POST(req: NextRequest) {
  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId, usuarioId } = auth; 

  const body = createSchema.parse(await req.json());

  const liquidacao = await prisma.liquidacao.create({
    data: {
      clienteId,
      usuarioId,
      empenhoId: body.empenhoId,
      credorId: body.credorId,
      dataLiquidacao: body.dataLiquidacao,
      valorLiquidado: body.valorLiquidado,
      descricao: body.descricao,
    },
  });

  return NextResponse.json(
    { sucesso: true, data: liquidacao },
    { status: 201 }
  );
}

import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";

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
  const tenant = await requireTenantAdmin(req);
  if (tenant instanceof NextResponse) return tenant;

  const { clienteId } = tenant;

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
  const tenant = await requireTenantAdmin(req);
  if (tenant instanceof NextResponse) return tenant;

  const { clienteId, usuarioId } = tenant;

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

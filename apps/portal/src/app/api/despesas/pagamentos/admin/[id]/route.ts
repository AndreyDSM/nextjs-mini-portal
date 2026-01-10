import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";

const schema = z.object({
  dataPagamento: z.coerce.date().optional(),
  valorPago: z.coerce.number().positive().optional(),
  tipoPagamento: z.string().optional(),
  fonteRecurso: z.string().nullable().optional(),
});

/**
 * ============================
 * PUT — ATUALIZAR PAGAMENTO
 * ============================
 */
export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const body = schema.parse(await req.json());

    const result = await prisma.pagamento.updateMany({
      where: {
        id,
        clienteId: tenant.clienteId,
        excluidoEm: null,
      },
      data: body,
    });

    if (result.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "PAGAMENTO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 400 }
    );
  }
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
  try {
    const { id } = await context.params;

    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const result = await prisma.pagamento.updateMany({
      where: {
        id,
        clienteId: tenant.clienteId,
        excluidoEm: null,
      },
      data: {
        excluidoEm: new Date(),
      },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "PAGAMENTO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

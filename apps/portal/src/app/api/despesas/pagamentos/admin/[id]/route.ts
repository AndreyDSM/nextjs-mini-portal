import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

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

    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    const body = schema.parse(await req.json());

    const result = await prisma.pagamento.updateMany({
      where: {
        id,
        clienteId: clienteId,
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

    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    const result = await prisma.pagamento.updateMany({
      where: {
        id,
        clienteId: clienteId,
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

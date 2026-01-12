import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { pt } from "zod/locales";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

z.config(pt());

/**
 * ============================
 * SCHEMA — UPDATE EMPENHO
 * ============================
 */
const UpdateEmpenhoSchema = z.object({
  ano: z.number().int().min(2000).optional(),
  numeroEmpenho: z.string().min(1).optional(),
  descricao: z.string().min(3).optional(),
  valorEmpenhado: z.coerce.number().positive().optional(),
  dataEmpenho: z.coerce.date().optional(),
  credorId: z.string().uuid().optional(),
  tipoEmpenho: z.string().min(3).optional(),
  fonteRecurso: z.string().nullable().optional(),
  unidadeGestora: z.string().nullable().optional(),
});

/**
 * ============================
 * GET — DETALHE DO EMPENHO
 * ============================
 */
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { id } = await context.params;

    const empenho = await prisma.empenho.findFirst({
      where: {
        id,
        clienteId,
        excluidoEm: null,
      },
      include: {
        Credor: {
          include: {
            pessoa: true,
          },
        },
      },
    });

    if (!empenho) {
      return NextResponse.json(
        { sucesso: false, erro: "EMPENHO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, data: empenho });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

/**
 * ============================
 * PUT — ATUALIZAR EMPENHO
 * ============================
 */
export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { id } = await context.params;

    const body = UpdateEmpenhoSchema.parse(await req.json());

    const result = await prisma.empenho.updateMany({
      where: {
        id,
        clienteId,
        excluidoEm: null,
      },
      data: {
        ...(body.ano !== undefined && { ano: body.ano }),
        ...(body.numeroEmpenho && { numeroEmpenho: body.numeroEmpenho }),
        ...(body.descricao && { descricao: body.descricao }),
        ...(body.valorEmpenhado && {
          valorEmpenhado: body.valorEmpenhado,
          saldoEmpenho: body.valorEmpenhado,
        }),
        ...(body.dataEmpenho && { dataEmpenho: body.dataEmpenho }),
        ...(body.credorId && { credorId: body.credorId }),
        ...(body.tipoEmpenho && { tipoEmpenho: body.tipoEmpenho }),
        ...(body.fonteRecurso !== undefined && {
          fonteRecurso: body.fonteRecurso,
        }),
        ...(body.unidadeGestora !== undefined && {
          unidadeGestora: body.unidadeGestora,
        }),
      },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "EMPENHO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      sucesso: true,
      mensagem: "Empenho atualizado com sucesso.",
    });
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
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { id } = await context.params;

    const result = await prisma.empenho.updateMany({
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
        { sucesso: false, erro: "EMPENHO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      sucesso: true,
      mensagem: "Empenho excluído com sucesso.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

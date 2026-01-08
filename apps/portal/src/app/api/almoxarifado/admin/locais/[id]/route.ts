import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";

/**
 * ============================
 * GET - DETALHE DO LOCAL
 * ============================
 */
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id } = await context.params;

    const local = await prisma.almoxarifadoLocal.findFirst({
      where: {
        id,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
    });

    if (!local) {
      return NextResponse.json(
        { sucesso: false, erro: "LOCAL_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, local });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

/**
 * ============================
 * PUT - ATUALIZAR LOCAL
 * ============================
 */
const updateSchema = z.object({
  nome: z.string().optional(),
  descricao: z.string().optional(),
});

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id } = await context.params;

    const body = updateSchema.parse(await req.json());

    const result = await prisma.almoxarifadoLocal.updateMany({
      where: {
        id,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      data: {
        ...body,
      },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "LOCAL_NAO_ENCONTRADO" },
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
 * DELETE - SOFT DELETE
 * ============================
 */
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id } = await context.params;

    const result = await prisma.almoxarifadoLocal.updateMany({
      where: {
        id,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      data: {
        ativo: false,
        excluidoEm: new Date(),
      },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "LOCAL_NAO_ENCONTRADO" },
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

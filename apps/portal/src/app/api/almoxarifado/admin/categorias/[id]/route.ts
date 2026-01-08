import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";

/**
 * ============================
 * GET - DETALHE DA CATEGORIA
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

    const categoria = await prisma.almoxarifadoCategoria.findFirst({
      where: {
        id,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
    });

    if (!categoria) {
      return NextResponse.json(
        { sucesso: false, erro: "CATEGORIA_NAO_ENCONTRADA" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, categoria });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

/**
 * ============================
 * PUT - ATUALIZAR CATEGORIA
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

    const categoria = await prisma.almoxarifadoCategoria.updateMany({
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

    if (categoria.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "CATEGORIA_NAO_ENCONTRADA" },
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

    const result = await prisma.almoxarifadoCategoria.updateMany({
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
        { sucesso: false, erro: "CATEGORIA_NAO_ENCONTRADA" },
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

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";

/**
 * =====================================================
 * SCHEMA
 * =====================================================
 */
const schema = z.object({
  logradouro: z.string().optional(),
  numero: z.string().optional(),
  complemento: z.string().optional(),
  bairro: z.string().optional(),
  cidade: z.string().optional(),
  estado: z.string().optional(),
  cep: z.string().optional(),
});

/**
 * =====================================================
 * PUT — ATUALIZAR ENDEREÇO
 * =====================================================
 */
export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ eid: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { eid } = await context.params;
    const data = schema.parse(await req.json());

    const existente = await prisma.endereco.findFirst({
      where: {
        id: eid,
        ativo: true,
        excluidoEm: null,
      },
    });

    if (!existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Endereço não encontrado ou removido." },
        { status: 404 }
      );
    }

    const endereco = await prisma.endereco.update({
      where: { id: eid },
      data,
    });

    return NextResponse.json({ sucesso: true, endereco });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { sucesso: false, erro: "Erro ao atualizar endereço." },
      { status: 500 }
    );
  }
}

/**
 * =====================================================
 * DELETE — SOFT DELETE ENDEREÇO
 * =====================================================
 */
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ eid: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { eid } = await context.params;

    const existente = await prisma.endereco.findFirst({
      where: {
        id: eid,
        ativo: true,
        excluidoEm: null,
      },
    });

    if (!existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Endereço não encontrado ou já removido." },
        { status: 404 }
      );
    }

    await prisma.endereco.update({
      where: { id: eid },
      data: {
        ativo: false,
        excluidoEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { sucesso: false, erro: "Erro ao remover endereço." },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";
import { z } from "zod";

const schema = z.object({
  telefone: z.string().optional(),
  tipo: z.string().optional(),
});

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string; tid: string }> }
) {
  try {
 

    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId, usuarioId } = tenant;

    const { tid } = await context.params;
    const data = schema.parse(await req.json());

    // 🔍 Verificar existência do telefone
    const existente = await prisma.organizacionalTelefone.findFirst({
      where: {
        id: tid,
        clienteId,
        ativo: true,
      },
    });

    if (!existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Telefone não encontrado ou já removido." },
        { status: 404 }
      );
    }

    const telefone = await prisma.organizacionalTelefone.update({
      where: { id: tid },
      data: {
        usuarioId,
        ...data,
      },
    });

    return NextResponse.json({ sucesso: true, telefone });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}


export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string; tid: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const { tid } = await context.params;

    const existente = await prisma.organizacionalTelefone.findFirst({
      where: {
        id: tid,
        clienteId,
        ativo: true,
      },
    });

    if (!existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Telefone não encontrado ou já removido." },
        { status: 404 }
      );
    }

    await prisma.organizacionalTelefone.update({
      where: { id: tid },
      data: {
        ativo: false,
        excluidoEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

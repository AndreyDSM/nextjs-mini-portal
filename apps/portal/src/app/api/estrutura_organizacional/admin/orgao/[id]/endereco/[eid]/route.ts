import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";
import { z } from "zod";

const schema = z.object({
  logradouro: z.string().optional(),
  numero: z.string().optional(),
  complemento: z.string().optional(),
  bairro: z.string().optional(),
  cidade: z.string().optional(),
  estado: z.string().optional(),
  cep: z.string().optional(),
  referencia: z.string().optional(),
});

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string; eid: string }> }
) {
  try {

    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId, usuarioId } = tenant;

    const { eid } = await context.params;
    const data = schema.parse(await req.json());

    const existente = await prisma.organizacionalEndereco.findFirst({
      where: {
        id: eid,
        clienteId,
        ativo: true,
      },
    });

    if (!existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Endereço não encontrado ou já removido." },
        { status: 404 }
      );
    }

    const endereco = await prisma.organizacionalEndereco.update({
      where: { id: eid },
      data: {
        usuarioId,
        ...data,
      },
    });

    return NextResponse.json({ sucesso: true, endereco });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}


export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string; eid: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const { eid } = await context.params;

    const existente = await prisma.organizacionalEndereco.findFirst({
      where: {
        id: eid,
        clienteId,
        ativo: true,
      },
    });

    if (!existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Endereço não encontrado ou já removido." },
        { status: 404 }
      );
    }

    await prisma.organizacionalEndereco.update({
      where: { id: eid },
      data: {
        ativo: false,
        excluidoEm: new Date(),
      }
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schema = z.object({
  logradouro: z.string().min(3),
  numero: z.string().optional(),
  complemento: z.string().optional(),
  bairro: z.string().min(2),
  cidade: z.string().min(2),
  estado: z.string().min(2),
  cep: z.string().optional(),
  referencia: z.string().optional(),
});

export async function GET(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id } = await context.params;

    const enderecos = await prisma.organizacionalEndereco.findMany({
      where: {
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      orderBy: { criadoEm: "desc" },
    });

    return NextResponse.json({ sucesso: true, enderecos });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const usuarioId = admin.usuarioId;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id } = await context.params;

    const data = schema.parse(await req.json());

    const endereco = await prisma.organizacionalEndereco.create({
      data: {
        orgaoId: id,
        clienteId,
        usuarioId,
        ...data,
      },
    });

    return NextResponse.json({ sucesso: true, endereco });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

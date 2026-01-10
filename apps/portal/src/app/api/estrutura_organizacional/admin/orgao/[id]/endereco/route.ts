import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import z from "zod";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { id: orgaoId } = await context.params;

    const enderecos = await prisma.endereco.findMany({
      where: {
        entidadeTipo: "ORGAO",
        entidadeId: orgaoId,
        ativo: true,
        excluidoEm: null,
      },
      orderBy: { criadoEm: "desc" },
    });

    return NextResponse.json({ sucesso: true, enderecos });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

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

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { id: orgaoId } = await context.params;
    const data = schema.parse(await req.json());

    const endereco = await prisma.endereco.create({
      data: {
        ...data,
        entidadeTipo: "ORGAO",
        entidadeId: orgaoId,
      },
    });

    return NextResponse.json({ sucesso: true, endereco });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}
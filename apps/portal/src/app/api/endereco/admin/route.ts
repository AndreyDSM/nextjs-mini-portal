// src/app/api/endereco/admin/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";

const schema = z.object({
  logradouro: z.string().min(3, "Logradouro obrigatório"),
  numero: z.string().min(1, "Número obrigatório"),
  complemento: z.string().optional(),
  bairro: z.string().min(2, "Bairro obrigatório"),
  cidade: z.string().min(2, "Cidade obrigatória"),
  estado: z.string().min(2).max(2, "UF obrigatória"),
  cep: z.string().min(8, "CEP obrigatório")
});


/* 📌 GET – retorna endereço existente */
export async function GET(req: NextRequest) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  const existente = await prisma.enderecoOrgao.findUnique({
    where: { clienteId: tenant.clienteId },
  });

  return NextResponse.json({ sucesso: true, endereco: existente }, { status: 200 });
}

/* 📌 POST – cria novo endereço */
export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { sucesso: false, erro: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const existente = await prisma.enderecoOrgao.findUnique({
      where: { clienteId },
    });

    if (existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Endereço já existe. Use PUT para editar." },
        { status: 400 }
      );
    }

    const user = await getUserFromRequest();

    const novo = await prisma.enderecoOrgao.create({
      data: {
        ...parsed.data,
        clienteId,
        usuarioId: user!.usuarioId,
      },
    });

    return NextResponse.json({ sucesso: true, endereco: novo }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

/* 📌 PUT – atualiza endereço */
export async function PUT(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { sucesso: false, erro: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const existente = await prisma.enderecoOrgao.findUnique({
      where: { clienteId },
    });

    if (!existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Nenhum endereço encontrado para editar." },
        { status: 404 }
      );
    }

    const atualizado = await prisma.enderecoOrgao.update({
      where: { clienteId },
      data: parsed.data,
    });

    return NextResponse.json({ sucesso: true, endereco: atualizado });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { getUserFromRequest } from "@/core/auth/getUserFromRequest";

/**
 * ============================
 * SCHEMA
 * ============================
 */
const schema = z.object({
  logradouro: z.string().min(3),
  numero: z.string().optional(),
  complemento: z.string().optional(),
  bairro: z.string().min(2),
  cidade: z.string().min(2),
  estado: z.string().length(2),
  cep: z.string().min(8),
});

/**
 * ============================
 * GET — ENDEREÇO DO CLIENTE
 * ============================
 */
export async function GET(req: NextRequest) {
  const tenant = await requireTenantAdmin(req);
  if (tenant instanceof NextResponse) return tenant;

  const endereco = await prisma.endereco.findFirst({
    where: {
      entidadeTipo: "CLIENTE",
      entidadeId: tenant.clienteId,
      excluidoEm: null,
    },
  });

  return NextResponse.json({ sucesso: true, endereco });
}

/**
 * ============================
 * POST — CRIAR ENDEREÇO
 * ============================
 */
export async function POST(req: NextRequest) {
  const tenant = await requireTenantAdmin(req);
  if (tenant instanceof NextResponse) return tenant;

  const body = schema.parse(await req.json());

  const existente = await prisma.endereco.findFirst({
    where: {
      entidadeTipo: "CLIENTE",
      entidadeId: tenant.clienteId,
      excluidoEm: null,
    },
  });

  if (existente) {
    return NextResponse.json(
      { sucesso: false, erro: "ENDERECO_JA_EXISTE" },
      { status: 409 }
    );
  }

  const user = await getUserFromRequest();
  if (!user?.usuarioId) {
    return NextResponse.json(
      { sucesso: false, erro: "USUARIO_NAO_IDENTIFICADO" },
      { status: 401 }
    );
  }

  const endereco = await prisma.endereco.create({
    data: {
      ...body,
      entidadeTipo: "CLIENTE",
      entidadeId: tenant.clienteId,
    },
  });

  return NextResponse.json(
    { sucesso: true, endereco },
    { status: 201 }
  );
}

/**
 * ============================
 * PUT — ATUALIZAR ENDEREÇO
 * ============================
 */
export async function PUT(req: NextRequest) {
  const tenant = await requireTenantAdmin(req);
  if (tenant instanceof NextResponse) return tenant;

  const body = schema.parse(await req.json());

  const result = await prisma.endereco.updateMany({
    where: {
      entidadeTipo: "CLIENTE",
      entidadeId: tenant.clienteId,
      excluidoEm: null,
    },
    data: body,
  });

  if (result.count === 0) {
    return NextResponse.json(
      { sucesso: false, erro: "ENDERECO_NAO_ENCONTRADO" },
      { status: 404 }
    );
  }

  return NextResponse.json({ sucesso: true });
}

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { getUserFromRequest } from "@/core/auth/getUserFromRequest";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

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
  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId } = auth; 

  const endereco = await prisma.endereco.findFirst({
    where: {
      entidadeTipo: "CLIENTE",
      entidadeId: clienteId,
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
  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId } = auth; 

  const body = schema.parse(await req.json());

  const existente = await prisma.endereco.findFirst({
    where: {
      entidadeTipo: "CLIENTE",
      entidadeId: clienteId,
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
      entidadeId: clienteId,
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
  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId } = auth; 

  const body = schema.parse(await req.json());

  const result = await prisma.endereco.updateMany({
    where: {
      entidadeTipo: "CLIENTE",
      entidadeId: clienteId,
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

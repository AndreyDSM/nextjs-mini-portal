import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

/**
 * ============================
 * SCHEMA — UPDATE CREDOR
 * ============================
 */
const updateSchema = z.object({
  nome: z.string().optional(),
  nomeFantasia: z.string().optional(),
  email: z.string().email().optional(),
  telefone: z.string().optional(),
});

/**
 * ============================
 * GET — DETALHE DO CREDOR
 * ============================
 */
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { id } = await context.params;

    const credor = await prisma.credor.findFirst({
      where: {
        id,
        clienteId,
        excluidoEm: null,
      },
      include: {
        pessoa: true,
      },
    });

    if (!credor) {
      return NextResponse.json(
        { sucesso: false, erro: "CREDOR_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, data: credor });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

/**
 * ============================
 * PUT — ATUALIZAR CREDOR
 * ============================
 */
export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { id } = await context.params;

    const body = updateSchema.parse(await req.json());

    const credor = await prisma.credor.findFirst({
      where: {
        id,
        clienteId,
        excluidoEm: null,
      },
      include: {
        pessoa: true,
      },
    });

    if (!credor) {
      return NextResponse.json(
        { sucesso: false, erro: "CREDOR_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    // 🔒 Evita duplicidade de nome / nomeFantasia
    if (body.nome || body.nomeFantasia) {
      const duplicado = await prisma.pessoa.findFirst({
        where: {
          clienteId,
          OR: [
            ...(body.nome ? [{ nome: body.nome }] : []),
            ...(body.nomeFantasia
              ? [{ nomeFantasia: body.nomeFantasia }]
              : []),
          ],
          id: { not: credor.pessoaId },
          excluidoEm: null,
        },
      });

      if (duplicado) {
        return NextResponse.json(
          { sucesso: false, erro: "NOME_JA_CADASTRADO" },
          { status: 409 }
        );
      }
    }

    await prisma.pessoa.update({
      where: { id: credor.pessoaId },
      data: body,
    });

    return NextResponse.json({
      sucesso: true,
      mensagem: "Credor atualizado com sucesso.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 400 }
    );
  }
}

/**
 * ============================
 * DELETE — SOFT DELETE
 * ============================
 */
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { id } = await context.params;

    const result = await prisma.credor.updateMany({
      where: {
        id,
        clienteId,
        excluidoEm: null,
      },
      data: {
        excluidoEm: new Date(),
      },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "CREDOR_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      sucesso: true,
      mensagem: "Credor excluído com sucesso.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schemaUpdate = z.object({
  nome: z.string().optional(),
  simbolo: z.string().optional().nullable(),
  tipo: z.enum(["EFETIVO", "COMISSIONADO", "ELETIVO", "TEMPORARIO"]).optional(),
  atribuicoes: z.string().optional().nullable(),
  baseLegal: z.string().optional().nullable(),
  cargaHoraria: z.number().int().positive().optional().nullable(),
  ativo: z.boolean().optional(),
});

/**
 * ============================
 * GET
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

    if (!id) {
      return NextResponse.json(
        { sucesso: false, erro: "ID_OBRIGATORIO" },
        { status: 400 }
      );
    }

    const cargo = await prisma.cargo.findFirst({
      where: {
        id,
        clienteId,
        excluidoEm: null,
      },
    });

    if (!cargo) {
      return NextResponse.json(
        { sucesso: false, erro: "CARGO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, cargo });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

/**
 * ============================
 * PUT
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

    if (!id) {
      return NextResponse.json(
        { sucesso: false, erro: "ID_OBRIGATORIO" },
        { status: 400 }
      );
    }

    const body = schemaUpdate.parse(await req.json());

    const result = await prisma.cargo.updateMany({
      where: {
        id,
        clienteId,
        excluidoEm: null,
      },
      data: body,
    });

    if (result.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "CARGO_NAO_ENCONTRADO" },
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

/**
 * ============================
 * DELETE (SOFT DELETE)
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

    if (!id) {
      return NextResponse.json(
        { sucesso: false, erro: "ID_OBRIGATORIO" },
        { status: 400 }
      );
    }

    const emUso = await prisma.cargo.count({
      where: {
        id,
        clienteId,
        OR: [
          { gestores: { some: {} } },
          { vinculos: { some: {} } },
        ],
      },
    });

    if (emUso > 0) {
      return NextResponse.json(
        { sucesso: false, erro: "CARGO_EM_USO" },
        { status: 409 }
      );
    }

    const result = await prisma.cargo.updateMany({
      where: {
        id,
        clienteId,
        excluidoEm: null,
      },
      data: {
        ativo: false,
        excluidoEm: new Date(),
      },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "CARGO_NAO_ENCONTRADO" },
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

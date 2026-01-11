// src/app/api/admin/contratos/[id]/status/route.ts
import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

export async function PATCH(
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
    const body = await req.json();

    const { ativo } = body;

    if (ativo === undefined) {
      return NextResponse.json(
        { sucesso: false, erro: "Status não informado." },
        { status: 400 }
      );
    }

    const atualizado = await prisma.contratoPNCP.updateMany({
      where: {
        id,
        clienteId,
      },
      data: {
        ativo,
        excluidoEm: ativo ? null : new Date(),
      },
    });

    if (!atualizado.count) {
      return NextResponse.json(
        { sucesso: false, erro: "Contrato não encontrado." },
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

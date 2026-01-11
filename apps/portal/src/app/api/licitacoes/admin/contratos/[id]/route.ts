// src/app/api/admin/contratos/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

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

    const contrato = await prisma.contratoPNCP.findFirst({
      where: {
        id,
        clienteId,
        ativo: true,
      },
      include: {
        processo: true,
        fornecedor: true,
        aditivos: true,
      },
    });

    if (!contrato) {
      return NextResponse.json(
        { sucesso: false, erro: "Contrato não encontrado." },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, data: contrato });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

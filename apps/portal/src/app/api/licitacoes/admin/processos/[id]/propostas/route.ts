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


    const processoId = id;

    const propostas = await prisma.licitacaoProposta.findMany({
      where: {
        processoId,
        clienteId,
      },
      include: {
        participante: true,
        item: true,
        lote: true,
      },
      orderBy: { criadaEm: "asc" },
    });

    return NextResponse.json({
      sucesso: true,
      data: propostas,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

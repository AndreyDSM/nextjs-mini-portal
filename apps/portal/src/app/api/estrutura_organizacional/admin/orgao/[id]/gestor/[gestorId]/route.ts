import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

export async function DELETE(
  req: NextRequest,
  context: {
    params: Promise<{
      id: string;
      gestorId: string;
    }>;
  }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    // ⚠️ params É Promise — obrigatório await
    const { id: orgaoId, gestorId } = await context.params;

    await prisma.organizacionalOrgaoGestor.updateMany({
      where: {
        orgaoId,
        gestorId,
        clienteId: clienteId,
        ativo: true,
      },
      data: {
        ativo: false,
      },
    });

    await prisma.orgao.updateMany({
      where: {
        id: orgaoId,
        gestorAtualId: gestorId,
      },
      data: {
        gestorAtualId: null,
      },
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    console.error("ERRO DESVINCULAR GESTOR:", err);

    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

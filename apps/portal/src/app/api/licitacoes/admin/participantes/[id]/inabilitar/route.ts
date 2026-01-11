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

    const { motivo } = await req.json();

    if (!motivo) {
      return NextResponse.json(
        { sucesso: false, erro: "Motivo da inabilitação é obrigatório." },
        { status: 400 }
      );
    }

    const participante = await prisma.licitacaoParticipante.update({
      where: {
        id,
        clienteId,
      },
      data: {
        habilitado: false,
        motivoInabilitacao: motivo,
      },
    });

    return NextResponse.json({
      sucesso: true,
      data: participante,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

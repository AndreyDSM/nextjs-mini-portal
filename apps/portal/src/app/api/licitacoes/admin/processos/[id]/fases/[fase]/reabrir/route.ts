import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string; fase: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { id: processoId, fase } = await context.params;

    const faseEncerrada = await prisma.licitacaoFase.findFirst({
      where: {
        processoId,
        clienteId,
        tipo: fase as any,
        ativa: false,
      },
    });

    if (!faseEncerrada) {
      return NextResponse.json(
        { sucesso: false, erro: "Fase não encontrada ou já ativa." },
        { status: 404 }
      );
    }

    const reaberta = await prisma.licitacaoFase.update({
      where: { id: faseEncerrada.id },
      data: {
        ativa: true,
        encerradaEm: null,
      },
    });

    return NextResponse.json({ sucesso: true, data: reaberta });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: "Erro ao reabrir fase." },
      { status: 500 }
    );
  }
}

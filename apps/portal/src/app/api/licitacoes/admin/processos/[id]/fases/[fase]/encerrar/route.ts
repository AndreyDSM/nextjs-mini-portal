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

    const faseAtiva = await prisma.licitacaoFase.findFirst({
      where: {
        processoId,
        clienteId,
        tipo: fase as any,
        ativa: true,
      },
    });

    if (!faseAtiva) {
      return NextResponse.json(
        { sucesso: false, erro: "Fase não encontrada ou já encerrada." },
        { status: 404 }
      );
    }

    const encerrada = await prisma.licitacaoFase.update({
      where: { id: faseAtiva.id },
      data: {
        ativa: false,
        encerradaEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true, data: encerrada });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: "Erro ao encerrar fase." },
      { status: 500 }
    );
  }
}

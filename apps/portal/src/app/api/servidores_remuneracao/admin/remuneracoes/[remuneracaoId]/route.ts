import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { requireTenantAdmin } from "@/core/auth/permissions";
import {prisma} from "@brportais/prisma";
import { NextRequest, NextResponse } from "next/server";

/* =========================
   GET - DETALHE REMUNERAÇÃO
========================= */
export async function GET(
  req: NextRequest,
  context: {
    params: Promise<{ remuneracaoId: string }>;
  }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    // ⚠️ obrigatório await
    const { remuneracaoId } = await context.params;

    const remuneracao = await prisma.servidorRemuneracao.findFirst({
      where: {
        id: remuneracaoId,
        clienteId,
        excluidoEm: null,
      },
      select: {
        id: true,
        mes: true,
        ano: true,
        remuneracaoBruta: true,
        remuneracaoLiquida: true,
        descontos: true,
        publicado: true,
      
        vinculo: {
          select: {
            servidor: {
              select: {
                nome: true,
                matricula: true,
              },
            },
            cargo: {
              select: {
                nome: true,
              },
            },
            orgao: {
              select: {
                nome: true,
              },
            },
          },
        },
      },      
    });

    return NextResponse.json({ sucesso: true, remuneracao });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

/* =========================
   DELETE - REMUNERAÇÃO
========================= */
export async function DELETE(
  req: NextRequest,
  context: {
    params: Promise<{ remuneracaoId: string }>;
  }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    const { remuneracaoId } = await context.params;

    await prisma.servidorRemuneracao.update({
      where: {
        id: remuneracaoId,
        clienteId: clienteId,
      },
      data: {
        excluidoEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

import { requireTenantAdmin } from "@/src/core/auth/permissions";
import prisma from "@brportais/prisma";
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
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;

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
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { remuneracaoId } = await context.params;

    await prisma.servidorRemuneracao.update({
      where: {
        id: remuneracaoId,
        clienteId: tenant.clienteId,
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

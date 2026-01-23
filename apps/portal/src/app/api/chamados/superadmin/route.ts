import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { prisma } from "@brportais/prisma";
import { Prisma, TicketPrioridade, TicketStatus, TicketTipo } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;

    const { clienteId } = auth;

    const pagina = Number(searchParams.get("pagina")) || 1;
    const limite = Number(searchParams.get("limite")) || 20;
    const status = searchParams.get("status") as TicketStatus;
    const prioridade = searchParams.get("prioridade") as TicketPrioridade;
    const tipo = searchParams.get("tipo") as TicketTipo;
    const dataInicio = searchParams.get("dataInicio");
    const dataFim = searchParams.get("dataFim");

    const skip = (pagina - 1) * limite;

    const where: Prisma.TicketWhereInput = {
      clienteId: clienteId,
      ...(status && { status }),
      ...(prioridade && { prioridade }),
      ...(tipo && { tipo }),
      criadoEm: {
        gte: dataInicio ? new Date(dataInicio) : undefined,
        lte: dataFim ? new Date(dataFim) : undefined,
      },
    };

    const [total, chamados] = await prisma.$transaction([
      prisma.ticket.count({ where }),
      prisma.ticket.findMany({
        skip,
        take: limite,
        where: where,
        include: {
          usuario: true,
          mensagens: {
            orderBy: { criadoEm: "desc" },
            take: 1,
          },
        },
        orderBy: { criadoEm: "desc" },
      }),
    ]);

    return NextResponse.json({
      chamados,
      sucesso: true,
      pagination: {
        pagina,
        limite,
        total,
        totalPaginas: Math.ceil(total / limite),
      },
    });
  } catch (error) {
    const msgError = error instanceof Error ? error.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

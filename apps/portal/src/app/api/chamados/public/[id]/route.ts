import { requireAuth } from "@/core/auth/permissions";
import { prisma } from "@brportais/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const tenant = await requireAuth();
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const ticketId = (await params).id;

    const ticket = await prisma.ticket.findFirst({
      where: {
        id: ticketId,
        clienteId: clienteId,
      },
      include: {
        mensagens: {
          include: {
            usuario: { select: { nome: true } },
            anexos: true,
          },
          orderBy: { criadoEm: "asc" },
        },
        anexos: true,
      },
    });

    if (!ticket) {
      return NextResponse.json({ error: "Chamado não encontrado" }, { status: 404 });
    }

    return NextResponse.json(ticket);
  } catch (error) {
    const msgError = error instanceof Error ? error.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const tenant = await requireAuth();
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const ticketId = (await params).id;

    const chamado = await prisma.ticket.updateMany({
      where: {
        id: ticketId,
        clienteId: clienteId,
        status: "RESOLVIDO",
        excluidoEm: null,
      },
      data: {
        status: "FECHADO",
        fechadoEm: new Date(),
      },
    });

    if (chamado.count === 0) {
      return NextResponse.json(
        { error: "O chamado só pode ser fechado quando o status for resolvido." },
        { status: 400 }
      );
    }

    return NextResponse.json({ sucesso: true, messagem: "Chamado fechado" });
  } catch (error) {
    console.log(error);
    const msgError = error instanceof Error ? error.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

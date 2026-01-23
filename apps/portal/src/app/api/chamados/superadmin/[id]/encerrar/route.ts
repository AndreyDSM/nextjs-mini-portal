import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { prisma } from "@brportais/prisma";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

const TicketIdSchema = z.uuidv4();

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;

    const { clienteId } = auth;

    const ticketId = (await params).id;

    const ticketIdValid = TicketIdSchema.safeParse(ticketId).success;

    if (!ticketIdValid) {
      return NextResponse.json(
        {
          sucesso: false,
          mensagem: "Id do chamado inválido",
        },
        {
          status: 400,
        }
      );
    }

    await prisma.ticket.update({
      where: { id: ticketId, clienteId: clienteId },
      data: {
        status: "FECHADO",
        resolvidoEm: new Date(),
      },
    });

    return NextResponse.json({
      sucesso: true,
      mensagem: "Chamado fechado.",
    });
  } catch (error) {
    const msgError = error instanceof Error ? error.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

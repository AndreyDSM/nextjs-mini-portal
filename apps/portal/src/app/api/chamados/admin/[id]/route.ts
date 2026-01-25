import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { sendEmail } from "@/core/notification/email";
import { emailBodies } from "@/core/notification/models-notifications";
import { prisma } from "@brportais/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;

    const { clienteId, usuarioId } = auth;

    const ticketId = (await params).id;

    const ticket = await prisma.ticket.findFirst({
      where: {
        id: ticketId,
        usuarioId: usuarioId,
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
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;

    const { clienteId, usuarioId } = auth;

    const ticketId = (await params).id;

    const chamado = await prisma.ticket.update({
      where: {
        id: ticketId,
        clienteId: clienteId,
        usuarioId: usuarioId,
        status: "RESOLVIDO",
        excluidoEm: null,
      },
      data: {
        status: "FECHADO",
        fechadoEm: new Date(),
      },
      include: {
        usuario: {
          select: {
            email: true,
          },
        },
      },
    });

    const htmlBody = emailBodies.chamado.atualizacao_status({
      titulo: chamado.titulo,
      status: chamado.status,
    });

    if (chamado.usuario?.email) {
      await sendEmail({
        to: chamado.usuario.email,
        subject: "Atualização de status de chamado",
        html: htmlBody,
      });
    }

    return NextResponse.json({ sucesso: true, messagem: "Chamado fechado" });
  } catch (error) {
    console.log(error);
    const msgError = error instanceof Error ? error.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

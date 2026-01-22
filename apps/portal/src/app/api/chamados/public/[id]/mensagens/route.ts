import { requireAuth } from "@/core/auth/permissions";
import { sendEmail } from "@/core/notification/email";
import { emailBodies } from "@/core/notification/models-notifications";
import { prisma } from "@brportais/prisma";
import { NextResponse } from "next/server";
import z from "zod";
import { pt } from "zod/locales";

z.config(pt());

const TicketResponseSchema = z.object({
  ticketId: z.uuidv4("Id do chamado inválido."),
  mensagem: z
    .string("A mensagem deve ser um texto válido")
    .min(5, "A mensagem deve conter 5 caracteres ou mais."),
});

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const tenant = await requireAuth();
    if (tenant instanceof NextResponse) return tenant;
    const { usuarioId } = tenant;

    const ticketId = (await params).id;
    const body = await req.json();

    const inputs = TicketResponseSchema.safeParse({ ...body, ticketId });

    if (inputs.error) {
      return NextResponse.json(
        { sucesso: false, mensagem: inputs.error.issues[0].message },
        { status: 400 }
      );
    }

    const mensagem = await prisma.ticketMensagem.create({
      data: {
        ticketId: inputs.data.ticketId,
        usuarioId: usuarioId,
        mensagem: inputs.data.mensagem,
      },
      include: {
        ticket: {
          select: {
            titulo: true,
          },
        },
        usuario: {
          select: {
            email: true,
          },
        },
      },
    });

    await prisma.ticket.update({
      where: { id: ticketId },
      data: { status: "EM_ATENDIMENTO" },
    });

    const htmlBody = emailBodies.chamado.nova_mensagem({
      titulo: mensagem.ticket.titulo,
      mensagem: inputs.data.mensagem,
    });

    if (mensagem.usuario?.email) {
      await sendEmail({
        to: mensagem.usuario.email,
        subject: "Chamado cadastrado",
        html: htmlBody,
      });
    }

    return NextResponse.json({ data: mensagem, sucesso: true }, { status: 201 });
  } catch (error) {
    const msgError = error instanceof Error ? error.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

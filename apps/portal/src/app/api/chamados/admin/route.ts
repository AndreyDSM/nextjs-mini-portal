import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { sendEmail } from "@/core/notification/email";
import { emailBodies } from "@/core/notification/models-notifications";
import { prisma } from "@brportais/prisma";
import { Prisma, TicketPrioridade, TicketStatus, TicketTipo } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { pt } from "zod/locales";

z.config(pt());

const TicketCreateSchema = z.object({
  titulo: z.string().min(10, "O título deve conter 10 caracteres ou mais."),
  descricao: z.string().min(15, "A descrição deve conter 3 caracteres ou mais."),
  prioridade: z.enum(Object.values(TicketPrioridade), "Opção inválida para o campo Propriedade."),
  tipo: z.enum(Object.values(TicketTipo), "Opção inválida para o campo Tipo."),
  emailDestinatario: z.email("Digite um email válido."),
});

export async function POST(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;

    const { clienteId, usuarioId } = auth;

    const body = await req.json();
    const inputs = TicketCreateSchema.safeParse(body);

    if (inputs.error) {
      return NextResponse.json(
        { sucesso: false, mensagem: inputs.error.issues[0].message },
        { status: 400 }
      );
    }

    const chamado = await prisma.ticket.create({
      data: {
        clienteId: clienteId,
        usuarioId: usuarioId,
        titulo: inputs.data.titulo,
        descricao: inputs.data.descricao,
        tipo: inputs.data.tipo,
        prioridade: inputs.data.prioridade,
      },
    });

    const htmlBody = emailBodies.chamado.novo_chamado({
      titulo: chamado.titulo,
      descricao: chamado.descricao,
      tipo: chamado.tipo,
      prioridade: chamado.prioridade,
    });

    await sendEmail({
      to: inputs.data.emailDestinatario,
      subject: "Chamado cadastrado",
      html: htmlBody,
    });

    return NextResponse.json({ data: chamado, sucesso: true }, { status: 201 });
  } catch (error) {
    const msgError = error instanceof Error ? error.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;

    const { clienteId, usuarioId } = auth;

    const { searchParams } = new URL(req.url);

    const pagina = Number(searchParams.get("pagina") || 1);
    const limite = Number(searchParams.get("limite") || 20);
    const status = searchParams.get("status") as TicketStatus;
    const propriedade = searchParams.get("propriedade") as TicketPrioridade;
    const tipo = searchParams.get("tipo") as TicketTipo;

    const skip = (pagina - 1) * limite;

    const where: Prisma.TicketWhereInput = {
      clienteId: clienteId,
      usuarioId: usuarioId,
      excluidoEm: null,
      ...(status && { status }),
      ...(propriedade && { propriedade }),
      ...(tipo && { tipo }),
    };

    const [total, chamados] = await prisma.$transaction([
      prisma.ticket.count({ where }),
      prisma.ticket.findMany({
        skip,
        take: limite,
        where: where,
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

import { NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { z } from "zod";

const schema = z.object({
  pergunta: z
    .string("Digite uma pergunta válida")
    .min(10, "A pergunta deve conter 10 caracteres ou mais."),
  resposta: z
    .string("Digite uma pergunta válida")
    .min(20, "A resposta deve conter 20 caracteres ou mais."),
  ativa: z.boolean().optional(),
});

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await requireAdmin();
  const { id } = await params;

  if (user instanceof NextResponse) {
    return user;
  }

  if (!id) {
    return NextResponse.json(
      {
        sucesso: false,
        mensagem: "Id da FAQ é obrigatório.",
      },
      {
        status: 400,
      }
    );
  }

  const faq = await prisma.faq.findUnique({
    where: {
      id: id,
      criadoPor: user.usuarioId,
      excluidoEm: null,
    },
  });

  if (!faq) {
    return NextResponse.json(
      {
        sucesso: false,
        mesagem: "FAQ não encontrada",
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    sucesso: true,
    faq,
  });
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await requireAdmin();
  const { id } = await params;

  if (user instanceof NextResponse) {
    return user;
  }

  if (!id) {
    return NextResponse.json(
      {
        sucesso: false,
        mensagem: "Id da FAQ é obrigatório.",
      },
      {
        status: 400,
      }
    );
  }

  const body = schema.safeParse(await req.json());

  if (!body.success) {
    const msgError = body.error.issues[0].message;
    return NextResponse.json(
      { sucesso: false, mensagem: msgError },
      { status: 400 }
    );
  }

  const faq = await prisma.faq.update({
    where: {
      id: id,
      criadoPor: user.usuarioId,
      excluidoEm: null,
    },
    data: {
      pergunta: body.data.pergunta,
      resposta: body.data.resposta,
      ...(Object.keys(body.data).includes("ativa") && {
        ativa: body.data.ativa,
      }),
      atualizadoEm: new Date(),
    },
  });

  return NextResponse.json({ sucesso: true, faq });
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await requireAdmin();
  const { id } = await params;

  if (user instanceof NextResponse) {
    return user;
  }

  if (!id) {
    return NextResponse.json(
      {
        sucesso: false,
        mensagem: "Id da FAQ é obrigatório.",
      },
      {
        status: 400,
      }
    );
  }

  await prisma.faq.update({
    where: { id: id, criadoPor: user.usuarioId },
    data: { excluidoEm: new Date() },
  });

  return NextResponse.json({
    sucesso: true,
    mensagem: "FAQ removido com sucesso.",
  });
}

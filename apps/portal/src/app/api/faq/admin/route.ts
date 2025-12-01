import { NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/backend/auth/permissions";
import { z } from "zod";

const schema = z.object({
  pergunta: z
    .string("Digite uma pergunta válida")
    .min(2, "Digite uma ergunta maior"),
  resposta: z
    .string("Digite uma pergunta válida")
    .min(2, "Digite uma resposta maior"),
  ativa: z.boolean(),
});

export async function POST(req: Request) {
  const user = await requireAdmin();

  const body = schema.safeParse(await req.json());

  if (!body.success) {
    const msgError = body.error.issues[0].message;
    return NextResponse.json(
      { sucesso: false, mensagem: msgError },
      { status: 400 }
    );
  }

  const date = new Date();
  const faq = await prisma.faq.create({
    data: {
      pergunta: body.data.pergunta,
      resposta: body.data.resposta,
      ativa: body.data.ativa,
      atualizadoEm: date,
      criadoEm: date,
      criadoPor: user.usuarioId,
    },
  });

  return NextResponse.json({ sucesso: true, faq });
}

export async function GET(req: Request) {
  const user = await requireAdmin();
  const { searchParams } = new URL(req.url);

  const ativa = searchParams.get("ativa") === "sim";

  const faqs = await prisma.faq.findMany({
    where: {
      criadoPor: user.usuarioId,
      ativa: ativa,
      excluidoEm: null,
    },
  });

  return NextResponse.json({ sucesso: true, faqs });
}

export async function PUT(req: Request) {
  const user = await requireAdmin();
  const { searchParams } = new URL(req.url);

  const faqId = searchParams.get("faqId");

  if (!faqId) {
    return NextResponse.json(
      {
        success: false,
        message: "Formato de id inválido.",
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
      id: faqId,
      criadoPor: user.usuarioId,
      excluidoEm: null,
    },
    data: {
      pergunta: body.data.pergunta,
      resposta: body.data.resposta,
      ativa: body.data.ativa,
      atualizadoEm: new Date(),
    },
  });

  return NextResponse.json({ sucesso: true, faq });
}

export async function DELETE(req: Request) {
  const user = await requireAdmin();
  const { searchParams } = new URL(req.url);

  const faqId = searchParams.get("faqId");

  if (!faqId) {
    return NextResponse.json(
      {
        success: false,
        message: "Formato de id inválido.",
      },
      {
        status: 400,
      }
    );
  }

  await prisma.faq.update({
    where: { id: faqId, criadoPor: user.usuarioId },
    data: { excluidoEm: new Date() },
  });

  return NextResponse.json({
    sucesso: true,
    mensagem: "FAQ removido com sucesso.",
  });
}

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

export async function POST(req: Request) {
  const user = await requireAdmin();

  if (user instanceof NextResponse) {
    return user;
  }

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
      ...(Object.keys(body.data).includes("ativa") && {
        ativa: body.data.ativa,
      }),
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

  if (user instanceof NextResponse) {
    return user;
  }

  const ativa = searchParams.get("ativa") === "sim";
  const pagina = Number(searchParams.get("pagina")) || 1;
  const limite = Number(searchParams.get("limite")) || 25;

  const skip = (pagina - 1) * limite;

  const [faqs, total] = await prisma.$transaction([
    prisma.faq.findMany({
      where: {
        criadoPor: user.usuarioId,
        ativa: ativa,
        excluidoEm: null,
      },
      skip: skip,
      take: limite,
    }),
    prisma.faq.count({
      where: {
        criadoPor: user.usuarioId,
        excluidoEm: null,
      },
    }),
  ]);

  return NextResponse.json({
    sucesso: true,
    faqs,
    pagina,
    limite,
    total,
    totalPages: Math.ceil(total / limite),
  });
}

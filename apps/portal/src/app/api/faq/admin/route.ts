import { NextResponse, NextRequest } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schema = z.object({
  pergunta: z.string().min(10, "A pergunta deve conter 10 caracteres ou mais."),
  resposta: z.string().min(20, "A resposta deve conter 20 caracteres ou mais."),
  ativa: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  const admin = await requireAdmin();

  if (admin instanceof NextResponse) {
    return admin;
  }

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;
  const { clienteId } = tenant;

  const body = schema.safeParse(await req.json());
  if (!body.success) {
    return NextResponse.json(
      { sucesso: false, mensagem: body.error.issues[0].message },
      { status: 400 }
    );
  }

  const date = new Date();

  const faq = await prisma.faq.create({
    data: {
      clienteId,
      usuarioId: admin.usuarioId,
      pergunta: body.data.pergunta,
      resposta: body.data.resposta,
      ...(Object.keys(body.data).includes("ativa") && {
        ativa: body.data.ativa,
      }),
      criadoEm: date,
      atualizadoEm: date,
    },
  });

  return NextResponse.json({ sucesso: true, faq });
}

export async function GET(req: NextRequest) {
  const admin = await requireAdmin();

  if (admin instanceof NextResponse) {
    return admin;
  }

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;
  const { clienteId } = tenant;

  const { searchParams } = req.nextUrl;
  const ativa = searchParams.get("ativa") === "sim";
  const pagina = Number(searchParams.get("pagina")) || 1;
  const limite = Number(searchParams.get("limite")) || 25;
  const skip = (pagina - 1) * limite;

  const [faqs, total] = await prisma.$transaction([
    prisma.faq.findMany({
      where: {
        clienteId,
        ...(searchParams.has("ativa") && { ativa }),
        excluidoEm: null,
      },
      skip,
      take: limite,
    }),
    prisma.faq.count({
      where: { clienteId, excluidoEm: null },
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

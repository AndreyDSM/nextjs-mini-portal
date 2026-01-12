import { requireTenantAdmin } from "@/core/auth/permissions";
import { prisma } from "@brportais/prisma";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schema = z.object({
  pergunta: z.string().min(10, "A pergunta deve conter 10 caracteres ou mais."),
  resposta: z.string().min(20, "A resposta deve conter 20 caracteres ou mais."),
  ativa: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId, usuarioId } = auth; 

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
      usuarioId,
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
  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId } = auth; 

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

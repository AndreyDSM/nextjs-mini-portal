import { NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { cookies } from "next/headers";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const clientId = (await cookies()).get("clientId")?.value;

  if (!clientId) {
    return NextResponse.json(
      {
        sucesso: false,
        mensagem: "Id do client não localizado.",
      },
      {
        status: 404,
      }
    );
  }

  const usuariosIdsDb = await prisma.usuario.findMany({
    where: {
      clienteId: clientId,
    },
    select: {
      id: true,
    },
  });

  const usuariosIds = usuariosIdsDb.map((u) => ({
    criadoPor: u.id,
  }));

  const pagina = Number(searchParams.get("pagina")) || 1;
  const limite = Number(searchParams.get("limite")) || 25;

  const skip = (pagina - 1) * limite;

  const [faqs, total] = await prisma.$transaction([
    prisma.faq.findMany({
      where: {
        ativa: true,
        excluidoEm: null,
        OR: usuariosIds,
      },
      skip: skip,
      take: limite,
    }),
    prisma.faq.count({
      where: {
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

import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";


export async function GET(req: NextRequest) {
  const tenant = await resolvePublicTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  const { clienteId } = tenant;

  const { searchParams } = new URL(req.url);
  const pagina = Number(searchParams.get("pagina")) || 1;
  const limite = Number(searchParams.get("limite")) || 25;
  const skip = (pagina - 1) * limite;

  const [faqs, total] = await prisma.$transaction([
    prisma.faq.findMany({
      where: {
        clienteId,
        ativa: true,
        excluidoEm: null,
      },
      skip,
      take: limite,
    }),
    prisma.faq.count({
      where: {
        clienteId,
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

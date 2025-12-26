// src/app/api/public/contratos/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";

export async function GET(req: NextRequest) {
  const tenant = await resolvePublicTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  const { clienteId } = tenant;
  const { searchParams } = new URL(req.url);

  const pagina = Number(searchParams.get("pagina")) || 1;
  const limite = Number(searchParams.get("limite")) || 20;
  const skip = (pagina - 1) * limite;

  const [total, contratos] = await Promise.all([
    prisma.contratoPNCP.count({
      where: { clienteId, ativo: true, excluidoEm: null },
    }),
    prisma.contratoPNCP.findMany({
      where: { clienteId, ativo: true, excluidoEm: null },
      skip,
      take: limite,
      orderBy: { criadoEm: "desc" },
      select: {
        id: true,
        numeroContrato: true,
        fornecedorNome: true,
        fornecedorDocumento: true,
        valor: true,
        dataAssinatura: true,
        inicioVigencia: true,
        fimVigencia: true,
      },
    }),
  ]);

  return NextResponse.json({
    sucesso: true,
    pagina,
    limite,
    total,
    totalPages: Math.ceil(total / limite),
    data: contratos,
  });
}

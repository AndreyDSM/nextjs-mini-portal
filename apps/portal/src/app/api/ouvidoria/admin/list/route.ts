import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function GET(req: NextRequest) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  const { searchParams } = new URL(req.url);
  const tipo = searchParams.get("tipo") || undefined;
  const status = searchParams.get("status") || undefined;

  const pagina = parseInt(searchParams.get("pagina") || "1", 10);
  const limite = parseInt(searchParams.get("limite") || "10", 10);
  const skip = (pagina - 1) * limite;

  const where = {
    clienteId: tenant.clienteId,
    tipo: tipo as any,
    status: status as any,
  };

  const total = await prisma.manifestacao.count({ where });

  const manifestacoes = await prisma.manifestacao.findMany({
    where,
    orderBy: { criadoEm: "desc" },
    skip,
    take: limite,
  });

  return NextResponse.json({
    sucesso: true,
    manifestacoes,
    total,
    pagina,
    limite,
    totalPaginas: Math.ceil(total / limite),
  });
}

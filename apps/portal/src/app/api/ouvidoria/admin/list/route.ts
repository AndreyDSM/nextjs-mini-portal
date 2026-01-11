import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

export async function GET(req: NextRequest) {

  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId } = auth; 

  const { searchParams } = new URL(req.url);
  const tipo = searchParams.get("tipo") || undefined;
  const status = searchParams.get("status") || undefined;

  const pagina = parseInt(searchParams.get("pagina") || "1", 10);
  const limite = parseInt(searchParams.get("limite") || "10", 10);
  const skip = (pagina - 1) * limite;

  const where = {
    clienteId: clienteId,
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

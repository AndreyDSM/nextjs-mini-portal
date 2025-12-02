import { NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/backend/auth/permissions";

export async function GET(req: Request) {
  const user = await requireAdmin();
  if (user instanceof NextResponse) return user;

  const { searchParams } = new URL(req.url);

  const tipo = searchParams.get("tipo") || undefined;
  const status = searchParams.get("status") || undefined;

  // 🔹 Paginação
  const pagina = parseInt(searchParams.get("pagina") || "1", 10);
  const limite = parseInt(searchParams.get("limite") || "10", 10);

  const skip = (pagina - 1) * limite;

  // 🔹 Contar total
  const total = await prisma.manifestacao.count({
    where: {
      clienteId: user.clienteId,
      tipo: tipo as any,
      status: status as any,
    },
  });

  // 🔹 Buscar registros paginados
  const manifestacoes = await prisma.manifestacao.findMany({
    where: {
      clienteId: user.clienteId,
      tipo: tipo as any,
      status: status as any,
    },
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

import { NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireAdmin } from "@/src/backend/auth/permissions";

export async function GET(req: Request) {
  const user = await requireAdmin();
  if (user instanceof NextResponse) return user;

  const cliente = await prisma.cliente.findUnique({
    where: { id: user.clienteId },
  });

  if (!cliente) {
    return NextResponse.json(
      { sucesso: false, erro: "CLIENTE_INVALIDO" },
      { status: 400 }
    );
  }

  const { searchParams } = new URL(req.url);

  const tipo = searchParams.get("tipo") || undefined;
  const status = searchParams.get("status") || undefined;

  const manifestacoes = await prisma.manifestacao.findMany({
    where: {
      clienteId: cliente.id,
      tipo: tipo as any,
      status: status as any,
    },
    orderBy: { criadoEm: "desc" },
  });

  return NextResponse.json({ sucesso: true, manifestacoes });
}

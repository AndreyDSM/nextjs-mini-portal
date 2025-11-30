import { NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireAdmin } from "@/src/backend/auth/permissions";

export async function GET(req: Request, { params }: any) {
  const user = await requireAdmin();
  if (user instanceof NextResponse) return user;

  const manifestacao = await prisma.manifestacao.findFirst({
    where: {
      id: params.id,
      clienteId: user.clienteId,
    },
    include: { respostas: true },
  });

  if (!manifestacao) {
    return NextResponse.json(
      { sucesso: false, erro: "MANIFESTACAO_NAO_ENCONTRADA" },
      { status: 404 }
    );
  }

  return NextResponse.json({ sucesso: true, manifestacao });
}

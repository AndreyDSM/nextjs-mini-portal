import { NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireAdmin } from "@/src/backend/auth/permissions";

export async function GET(req: Request, { params }: any) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const respostas = await prisma.respostaOuvidoria.findMany({
    where: { manifestacaoId: params.id },
    orderBy: { enviadoEm: "asc" },
  });

  return NextResponse.json({ sucesso: true, respostas });
}

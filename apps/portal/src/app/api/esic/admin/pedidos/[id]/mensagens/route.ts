import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const { id } = params;
  const body = await req.json();

  if (!body.texto?.trim()) {
    return NextResponse.json(
      { sucesso: false, erro: "Texto obrigatório" },
      { status: 400 }
    );
  }

  const msg = await prisma.esicMensagem.create({
    data: {
      pedidoId: id,
      texto: body.texto,
      tipo: "ADMIN",
    },
  });

  return NextResponse.json({ sucesso: true, mensagem: msg });
}

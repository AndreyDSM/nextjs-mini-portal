import { NextRequest, NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireSuperAdmin } from "@/src/backend/auth/permissions";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  const { id } = await context.params; // 👈 ESSA É A LINHA CRUCIAL

  const cliente = await prisma.cliente.findUnique({
    where: { id },
    include: {
      modulos: {
        select: { modulo: true },
      },
    },
  });

  if (!cliente) {
    return NextResponse.json(
      { sucesso: false, mensagem: "Cliente não encontrado." },
      { status: 404 }
    );
  }

  return NextResponse.json({ sucesso: true, cliente });
}

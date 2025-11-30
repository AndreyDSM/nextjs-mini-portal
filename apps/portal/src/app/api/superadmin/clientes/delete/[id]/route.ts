import { NextRequest, NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireSuperAdmin } from "@/src/backend/auth/permissions";

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  const { id } = await context.params;

  await prisma.cliente.delete({
    where: { id },
  });

  return NextResponse.json({
    sucesso: true,
    mensagem: "Cliente removido com sucesso.",
  });
}

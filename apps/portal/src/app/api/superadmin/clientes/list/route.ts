import { NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireSuperAdmin } from "@/src/backend/auth/permissions";

export async function GET() {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  const clientes = await prisma.cliente.findMany({
    include: {
      modulos: {
        select: { modulo: true },
      },
    },
    orderBy: { nome: "asc" }
  });

  return NextResponse.json({ sucesso: true, clientes });
}

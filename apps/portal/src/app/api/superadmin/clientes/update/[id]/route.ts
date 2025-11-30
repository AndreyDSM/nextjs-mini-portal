import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/src/backend/lib/prisma";
import { requireSuperAdmin } from "@/src/backend/auth/permissions";

const schema = z.object({
  nome: z.string().min(2).optional(),
  dominio: z.string().min(5).optional(),
  dominioDev: z.string().optional(),
  ativo: z.boolean().optional(),
});

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  const { id } = await context.params;

  const body = schema.parse(await request.json());

  const cliente = await prisma.cliente.update({
    where: { id },
    data: body,
  });

  return NextResponse.json({ sucesso: true, cliente });
}

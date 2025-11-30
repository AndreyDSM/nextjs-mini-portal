import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/src/backend/lib/prisma";
import { requireSuperAdmin } from "@/src/backend/auth/permissions";

const schema = z.object({
  nome: z.string().min(2),
});

export async function PUT( request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  const { id } = await context.params;

  const body = await request.json();
  const { nome } = schema.parse(body);

  const modulo = await prisma.modulo.update({
    where: { id },
    data: { nome },
  });

  return NextResponse.json({ sucesso: true, modulo });
}

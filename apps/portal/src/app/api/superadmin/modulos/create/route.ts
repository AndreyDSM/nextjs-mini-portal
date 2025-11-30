import { NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireSuperAdmin } from "@/src/backend/auth/permissions";
import { z } from "zod";

const schema = z.object({
  nome: z.string().min(2),
});

export async function POST(req: Request) {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  const body = await req.json();
  const { nome } = schema.parse(body);

  const exists = await prisma.modulo.findFirst({ where: { nome } });
  if (exists) {
    return NextResponse.json(
      { sucesso: false, mensagem: "Módulo já existe." },
      { status: 400 }
    );
  }

  const modulo = await prisma.modulo.create({
    data: { nome },
  });

  return NextResponse.json({ sucesso: true, modulo });
}

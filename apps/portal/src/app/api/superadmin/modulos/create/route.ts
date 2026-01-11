import { NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireSuperAdmin } from "@/core/auth/permissions";
import { z } from "zod";

const schema = z.object({
  codigo: z
    .string()
    .min(2)
    .regex(/^[A-Z0-9_]+$/, "Código deve ser MAIÚSCULO e sem espaços"),
  nome: z.string().min(2),
  descricao: z.string().optional(),
});

export async function POST(req: Request) {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  const body = await req.json();
  const { codigo, nome, descricao } = schema.parse(body);

  // 🔎 Verifica se já existe módulo com mesmo código
  const exists = await prisma.modulo.findUnique({
    where: { codigo },
  });

  if (exists) {
    return NextResponse.json(
      { sucesso: false, erro: "MÓDULO_JÁ_EXISTE" },
      { status: 400 }
    );
  }

  const modulo = await prisma.modulo.create({
    data: {
      codigo,
      nome,
      descricao,
    },
  });

  return NextResponse.json({ sucesso: true, modulo });
}

import { NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireSuperAdmin } from "@/src/backend/auth/permissions";
import { z } from "zod";

const schema = z.object({
  nome: z.string().min(2),
  dominio: z.string().min(5),
  dominioDev: z.string().optional(),
});

export async function POST(req: Request) {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  const body = schema.parse(await req.json());

  const exists = await prisma.cliente.findFirst({
    where: { dominio: body.dominio },
  });

  if (exists) {
    return NextResponse.json(
      { sucesso: false, mensagem: "Domínio já cadastrado." },
      { status: 400 }
    );
  }

  const cliente = await prisma.cliente.create({
    data: {
      nome: body.nome,
      dominio: body.dominio,
      dominioDev: body.dominioDev || null,
      ativo: true,
    },
  });

  return NextResponse.json({ sucesso: true, cliente });
}

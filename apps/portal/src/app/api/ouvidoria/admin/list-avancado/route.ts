import { NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireAdmin } from "@/src/backend/auth/permissions";
import { z } from "zod";

const schema = z.object({
  tipo: z.string().optional(),
  status: z.string().optional(),
  dataInicio: z.string().optional(),
  dataFim: z.string().optional(),
});

export async function POST(req: Request) {
  const user = await requireAdmin();
  if (user instanceof NextResponse) return user;

  const data = schema.parse(await req.json());

  const manifestacoes = await prisma.manifestacao.findMany({
    where: {
      clienteId: user.clienteId,
      tipo: data.tipo as any,
      status: data.status as any,
      criadoEm: {
        gte: data.dataInicio ? new Date(data.dataInicio) : undefined,
        lte: data.dataFim ? new Date(data.dataFim) : undefined,
      },
    },
    orderBy: { criadoEm: "desc" },
  });

  return NextResponse.json({ sucesso: true, manifestacoes });
}

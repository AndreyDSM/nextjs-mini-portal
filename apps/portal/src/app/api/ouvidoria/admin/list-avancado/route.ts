import { NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/backend/auth/permissions";
import { z } from "zod";

const schema = z.object({
  tipo: z.string().optional(),
  status: z.string().optional(),
  dataInicio: z.string().optional(),
  dataFim: z.string().optional(),
  pagina: z.number().optional().default(1),
  limite: z.number().optional().default(10),
});

export async function POST(req: Request) {
  const user = await requireAdmin();
  if (user instanceof NextResponse) return user;

  const data = schema.parse(await req.json());

  const pagina = data.pagina;
  const limite = data.limite;
  const skip = (pagina - 1) * limite;

  // 🔹 Contagem total
  const total = await prisma.manifestacao.count({
    where: {
      clienteId: user.clienteId,
      tipo: data.tipo as any,
      status: data.status as any,
      criadoEm: {
        gte: data.dataInicio ? new Date(data.dataInicio) : undefined,
        lte: data.dataFim ? new Date(data.dataFim) : undefined,
      },
    },
  });

  // 🔹 Lista paginada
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
    skip,
    take: limite,
  });

  return NextResponse.json({
    sucesso: true,
    manifestacoes,
    total,
    pagina,
    limite,
    totalPaginas: Math.ceil(total / limite),
  });
}

import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schema = z.object({
  tipo: z.string().optional(),
  status: z.string().optional(),
  dataInicio: z.string().optional(),
  dataFim: z.string().optional(),
  protocolo: z.string().optional(),
  pagina: z.number().optional().default(1),
  limite: z.number().optional().default(10),
});

export async function POST(req: NextRequest) {

  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId } = auth; 

  const data = schema.parse(await req.json());

  const skip = (data.pagina - 1) * data.limite;

  const where = {
    clienteId: clienteId,
    tipo: data.tipo ? (data.tipo as any) : undefined,
    status: data.status ? (data.status as any) : undefined,
    protocolo: data.protocolo || undefined,
    criadoEm: {
      gte: data.dataInicio ? new Date(data.dataInicio) : undefined,
      lte: data.dataFim ? new Date(data.dataFim) : undefined,
    },
  };

  const total = await prisma.manifestacao.count({ where });

  const manifestacoes = await prisma.manifestacao.findMany({
    where,
    orderBy: { criadoEm: "desc" },
    skip,
    take: data.limite,
  });

  return NextResponse.json({
    sucesso: true,
    manifestacoes,
    total,
    pagina: data.pagina,
    limite: data.limite,
    totalPaginas: Math.ceil(total / data.limite),
  });
}

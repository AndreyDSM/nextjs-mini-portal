import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  const { id } = await context.params;

  const respostas = await prisma.respostaOuvidoria.findMany({
    where: {
      manifestacaoId: id,
      manifestacao: {
        clienteId: tenant.clienteId,
      },
    },
    orderBy: { enviadoEm: "asc" },
  });

  const respostasSerializadas = respostas.map((r: { enviadoEm: { toISOString: () => any; }; }) => ({
    ...r,
    enviadoEm: r.enviadoEm?.toISOString() ?? null,
  }));

  return NextResponse.json({ sucesso: true, respostas: respostasSerializadas });
}

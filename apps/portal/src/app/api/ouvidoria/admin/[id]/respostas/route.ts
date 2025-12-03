import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function GET(req: NextRequest, { params }: any) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  const respostas = await prisma.respostaOuvidoria.findMany({
    where: {
      manifestacaoId: params.id,
      manifestacao: {
        clienteId: tenant.clienteId,
      },
    },
    orderBy: { enviadoEm: "asc" },
  });

  return NextResponse.json({ sucesso: true, respostas });
}

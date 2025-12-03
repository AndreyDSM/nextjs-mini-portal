import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function GET(req: NextRequest, { params }: any) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  const manifestacao = await prisma.manifestacao.findFirst({
    where: {
      id: params.id,
      clienteId: tenant.clienteId,
    },
    include: { respostas: true },
  });

  if (!manifestacao) {
    return NextResponse.json(
      { sucesso: false, erro: "MANIFESTACAO_NAO_ENCONTRADA" },
      { status: 404 }
    );
  }

  return NextResponse.json({ sucesso: true, manifestacao });
}

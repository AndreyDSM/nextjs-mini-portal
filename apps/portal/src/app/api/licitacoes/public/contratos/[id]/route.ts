// src/app/api/public/contratos/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const tenant = await resolvePublicTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  const { clienteId } = tenant;
  const { id } = await context.params;

  const contrato = await prisma.contratoPNCP.findFirst({
    where: {
      id,
      clienteId,
      ativo: true,
      excluidoEm: null,
    },
    include: {
      aditivos: true,
      processo: {
        select: {
          numeroProcesso: true,
          ano: true,
          objeto: true,
        },
      },
    },
  });

  if (!contrato) {
    return NextResponse.json(
      { sucesso: false, erro: "Contrato não encontrado." },
      { status: 404 }
    );
  }

  return NextResponse.json({ sucesso: true, data: contrato });
}

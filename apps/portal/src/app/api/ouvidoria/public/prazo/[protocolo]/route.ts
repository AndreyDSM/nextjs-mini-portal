import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ protocolo: string }> }
) {
  const { protocolo } = await context.params;

  if (!protocolo || protocolo.trim() === "") {
    return NextResponse.json(
      { sucesso: false, erro: "PROTOCOLO_OBRIGATORIO" },
      { status: 400 }
    );
  }

  const tenant = await resolvePublicTenant(req);
  if (tenant instanceof NextResponse) return tenant;
  const { clienteId } = tenant;

  const dados = await prisma.manifestacao.findFirst({
    where: { clienteId, protocolo },
    select: { prazoResposta: true },
  });

  if (!dados) {
    return NextResponse.json(
      { sucesso: false, erro: "PROTOCOLO_NAO_ENCONTRADO" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    sucesso: true,
    prazo: dados.prazoResposta,
  });
}

import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function GET(req: NextRequest) {
  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  const { clienteId } = tenant;

  const config = await prisma.faleConoscoConfig.findFirst({
    where: { clienteId },
    include: { telefones: true },
  });

  if (!config) {
    return NextResponse.json(
      {
        sucesso: false,
        mensagem: "Configuração de Fale Conosco não encontrada.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json({ sucesso: true, config });
}

import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;

    const gestores = await prisma.organizacionalGestor.findMany({
      where: {
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      include: {
        historicoOrgaos: true,
      },
      orderBy: { nome: "asc" },
    });

    return NextResponse.json({ sucesso: true, gestores });
  } catch (err: any) {
    console.error("ERRO PUBLIC GESTORES:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_GESTORES" },
      { status: 500 }
    );
  }
}

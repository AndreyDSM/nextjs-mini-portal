import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;

    const orgaos = await prisma.organizacionalOrgao.findMany({
      where: {
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      include: {
        gestorAtual: true,
        subOrgaos: true,
      },
      orderBy: { nome: "asc" },
    });

    return NextResponse.json({ sucesso: true, orgaos });
  } catch (err: any) {
    console.error("ERRO PUBLIC ORGAO LIST:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_ORGAOS" },
      { status: 500 }
    );
  }
}

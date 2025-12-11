import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id } = await context.params;

    const orgao = await prisma.organizacionalOrgao.findFirst({
      where: { id, clienteId },
      include: {
        gestorAtual: true,
        gestores: true, // histórico completo
        subOrgaos: true,
        enderecos: true,
        telefones: true,
      },
    });

    if (!orgao) {
      return NextResponse.json(
        { sucesso: false, erro: "ORGAO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, orgao });
  } catch (err: any) {
    console.error("ERRO PUBLIC ORGAO DETALHE:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_DETALHAR_ORGAO" },
      { status: 500 }
    );
  }
}

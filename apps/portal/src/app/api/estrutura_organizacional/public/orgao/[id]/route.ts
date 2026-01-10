import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/core/tenants/resolvePublicTenant";
import { EntidadeEndereco } from "@prisma/client";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id } = await context.params;

    const orgao = await prisma.orgao.findFirst({
      where: {
        id,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      include: {
        gestorAtual: true,
        gestores: true,
        subOrgaos: true,
        telefones: true,
      },
    });

    if (!orgao) {
      return NextResponse.json(
        { sucesso: false, erro: "ORGAO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    const enderecos = await prisma.endereco.findMany({
      where: {
        entidadeTipo: EntidadeEndereco.ORGAO,
        entidadeId: orgao.id,
        ativo: true,
        excluidoEm: null,
      },
      orderBy: { criadoEm: "desc" },
    });

    return NextResponse.json({
      sucesso: true,
      orgao: {
        ...orgao,
        enderecos,
      },
    });
  } catch (err) {
    console.error("ERRO PUBLIC ORGAO DETALHE:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_DETALHAR_ORGAO" },
      { status: 500 }
    );
  }
}

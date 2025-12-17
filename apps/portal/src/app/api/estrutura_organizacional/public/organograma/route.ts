import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";

function montarArvore(orgaos: any[], paiId: string | null): any[] {
  return orgaos
    .filter((o) => o.orgaoPaiId === paiId)
    .map((o) => ({
      id: o.id,
      nome: o.nome,
      sigla: o.sigla,
      tipo: o.tipo,
      gestorAtual: o.gestorAtual || null,
      subOrgaos: montarArvore(orgaos, o.id),
    }));
}

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const url = new URL(req.url);

    // Filtros opcionais
    const nome = url.searchParams.get("nome") || undefined;
    const orgaoPaiId = url.searchParams.get("orgaoPaiId") || undefined;

    const where: any = {
      clienteId,
      ativo: true,
      excluidoEm: null,
    };

    if (nome) where.nome = { contains: nome, mode: "insensitive" };
    if (orgaoPaiId) where.orgaoPaiId = orgaoPaiId;

    const orgaos = await prisma.organizacionalOrgao.findMany({
      where,
      include: { gestorAtual: true },
      orderBy: { nome: "asc" },
    });

    const arvore = montarArvore(orgaos, orgaoPaiId || null);

    return NextResponse.json({ sucesso: true, organograma: arvore });
  } catch (err: any) {
    console.error("ERRO PUBLIC ORGANOGRAMA:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_GERAR_ORGANOGRAMA" },
      { status: 500 }
    );
  }
}

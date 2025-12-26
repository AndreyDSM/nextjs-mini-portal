// src/app/api/public/licitacoes/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { searchParams } = new URL(req.url);

    const pagina = Number(searchParams.get("pagina")) || 1;
    const limite = Number(searchParams.get("limite")) || 20;
    const skip = (pagina - 1) * limite;

    const where: any = {
      clienteId,
      ativo: true,
      excluidoEm: null,
      status: {
        in: ["PUBLICADO", "EM_ANDAMENTO", "HOMOLOGADO"],
      },
    };

    if (searchParams.get("ano")) {
      where.ano = Number(searchParams.get("ano"));
    }

    if (searchParams.get("modalidade")) {
      where.modalidade = searchParams.get("modalidade");
    }

    const [total, licitacoes] = await Promise.all([
      prisma.licitacaoProcesso.count({ where }),
      prisma.licitacaoProcesso.findMany({
        where,
        skip,
        take: limite,
        orderBy: { dataPublicacaoLocal: "desc" },
        select: {
          id: true,
          numeroProcesso: true,
          ano: true,
          objeto: true,
          modalidade: true,
          criterioJulgamento: true,
          valorEstimado: true,
          status: true,
          dataAbertura: true,
          orgaoNome: true,
        },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      pagina,
      limite,
      total,
      totalPages: Math.ceil(total / limite),
      data: licitacoes,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

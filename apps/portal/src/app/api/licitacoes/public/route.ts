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
    
    if (searchParams.get("status")) {
      where.status = searchParams.get("status");
    }
    
    if (searchParams.get("numeroProcesso")) {
      where.numeroProcesso = {
        contains: searchParams.get("numeroProcesso"),
      };
    }
    
    if (searchParams.get("orgao")) {
      where.orgaoNome = {
        contains: searchParams.get("orgao"),
      };
    }
    
    if (searchParams.get("criterioJulgamento")) {
      where.criterioJulgamento = searchParams.get("criterioJulgamento");
    }
    
    if (searchParams.get("valorMin") || searchParams.get("valorMax")) {
      where.valorEstimado = {};
      if (searchParams.get("valorMin")) {
        where.valorEstimado.gte = Number(searchParams.get("valorMin"));
      }
      if (searchParams.get("valorMax")) {
        where.valorEstimado.lte = Number(searchParams.get("valorMax"));
      }
    }
    
    if (searchParams.get("dataInicio") || searchParams.get("dataFim")) {
      where.dataAbertura = {};
      if (searchParams.get("dataInicio")) {
        where.dataAbertura.gte = new Date(searchParams.get("dataInicio")!);
      }
      if (searchParams.get("dataFim")) {
        where.dataAbertura.lte = new Date(searchParams.get("dataFim")!);
      }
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

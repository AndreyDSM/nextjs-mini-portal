import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { resolvePublicTenant } from "@/core/tenants/resolvePublicTenant";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const url = new URL(req.url);

    const pagina = Number(url.searchParams.get("pagina") || 1);
    const limite = Number(url.searchParams.get("limite") || 20);
    const skip = (pagina - 1) * limite;

    const orgaoId = url.searchParams.get("orgaoId") || undefined;
    const status = url.searchParams.get("status") || undefined;
    const itemNome = url.searchParams.get("itemNome") || undefined;
    const dataInicio = url.searchParams.get("dataInicio");
    const dataFim = url.searchParams.get("dataFim");

    const where: any = {
      clienteId,
      status: { in: ["ATENDIDA", "CANCELADA"] },

      ...(orgaoId && { orgaoId }),
      ...(status && { status }),

      ...(itemNome && {
        itens: {
          some: {
            item: {
              nome: { contains: itemNome },
            },
          },
        },
      }),

      ...(dataInicio || dataFim
        ? {
            criadoEm: {
              ...(dataInicio && { gte: new Date(dataInicio) }),
              ...(dataFim && { lte: new Date(dataFim) }),
            },
          }
        : {}),
    };

    const [total, requisicoes] = await prisma.$transaction([
      prisma.almoxarifadoRequisicao.count({ where }),
      prisma.almoxarifadoRequisicao.findMany({
        where,
        skip,
        take: limite,
        orderBy: { criadoEm: "desc" },
        select: {
          id: true,
          status: true,
          observacao: true,
          motivoCancelamento: true,
          criadoEm: true,
          orgao: { select: { nome: true } },
          itens: {
            select: {
              quantidadeSolicitada: true,
              quantidadeAtendida: true,
              item: {
                select: { nome: true, unidadeMedida: true },
              },
            },
          },
        },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      pagination: {
        pagina,
        limite,
        total,
        totalPaginas: Math.ceil(total / limite),
      },
      requisicoes,
    });
  } catch (err) {
    console.error("ERRO PUBLIC REQUISICOES:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_REQUISICOES" },
      { status: 500 }
    );
  }
}

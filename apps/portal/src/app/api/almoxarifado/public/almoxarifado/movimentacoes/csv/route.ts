import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { resolvePublicTenant } from "@/core/tenants/resolvePublicTenant";
import { Prisma, AlmoxarifadoTipoMovimento } from "@prisma/client";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const url = new URL(req.url);

    const pagina = Number(url.searchParams.get("pagina") || 1);
    const limite = Number(url.searchParams.get("limite") || 20);
    const skip = (pagina - 1) * limite;

    const itemId = url.searchParams.get("itemId") || undefined;
    const itemNome = url.searchParams.get("itemNome") || undefined;
    const localId = url.searchParams.get("localId") || undefined;

    const tipoParam = url.searchParams.get("tipo");

    const tipoMovimento: AlmoxarifadoTipoMovimento | undefined =
      tipoParam &&
      Object.values(AlmoxarifadoTipoMovimento).includes(
        tipoParam as AlmoxarifadoTipoMovimento
      )
        ? (tipoParam as AlmoxarifadoTipoMovimento)
        : undefined;

    const dataInicio = url.searchParams.get("dataInicio");
    const dataFim = url.searchParams.get("dataFim");

    const where: Prisma.AlmoxarifadoMovimentoWhereInput = {
      clienteId,

      ...(itemId && { itemId }),
      ...(localId && { localId }),
      ...(tipoMovimento && { tipo: tipoMovimento }),

      ...(itemNome && {
        item: {
          nome: { contains: itemNome },
        },
      }),

      ...(dataInicio || dataFim
        ? {
            dataMovimento: {
              ...(dataInicio && { gte: new Date(dataInicio) }),
              ...(dataFim && { lte: new Date(dataFim) }),
            },
          }
        : {}),
    };

    const [total, movimentacoes] = await prisma.$transaction([
      prisma.almoxarifadoMovimento.count({ where }),
      prisma.almoxarifadoMovimento.findMany({
        where,
        skip,
        take: limite,
        orderBy: {
          dataMovimento: Prisma.SortOrder.desc,
        },
        select: {
          dataMovimento: true,
          tipo: true,
          quantidade: true,
          saldoApos: true,
          item: { select: { nome: true } },
          local: { select: { nome: true } },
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
      movimentacoes,
    });
  } catch (err) {
    console.error("ERRO PUBLIC MOVIMENTACOES:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_MOVIMENTACOES" },
      { status: 500 }
    );
  }
}

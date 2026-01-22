import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { resolvePublicTenant } from "@/core/tenants/resolvePublicTenant";
import { Prisma } from "@prisma/client";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const url = new URL(req.url);

    const pagina = Number(url.searchParams.get("pagina") || 1);
    const limite = Number(url.searchParams.get("limite") || 20);
    const search = url.searchParams.get("search") || undefined;
    const categoriaId = url.searchParams.get("categoriaId") || undefined;
    const categoriaNome = url.searchParams.get("categoriaNome") || undefined;
    const localId = url.searchParams.get("localId") || undefined;
    const comEstoque = url.searchParams.get("comEstoque");
    const semEstoque = url.searchParams.get("semEstoque");

    const skip = (pagina - 1) * limite;

    const where: Prisma.AlmoxarifadoItemWhereInput = {
      clienteId,
      ativo: true,

      ...(search && {
        OR: [
          { nome: { contains: search } },
          { codigo: { contains: search } },
        ],
      }),

      ...(categoriaId && { categoriaId }),

      ...(categoriaNome && {
        categoria: {
          nome: { contains: categoriaNome },
        },
      }),

      ...(localId && {
        estoques: {
          some: { localId },
        },
      }),

      ...(comEstoque === "true" && {
        estoques: {
          some: { quantidade: { gt: 0 } },
        },
      }),

      ...(semEstoque === "true" && {
        estoques: {
          none: {},
        },
      }),
    };

    const orderBy: Prisma.AlmoxarifadoItemOrderByWithRelationInput = {
      nome: Prisma.SortOrder.asc,
    };

    const [total, itens] = await prisma.$transaction([
      prisma.almoxarifadoItem.count({ where }),
      prisma.almoxarifadoItem.findMany({
        where,
        skip,
        take: limite,
        orderBy,
        select: {
          id: true,
          nome: true,
          codigo: true,
          unidadeMedida: true,
          categoria: { select: { nome: true } },
          estoques: {
            select: {
              quantidade: true,
              local: { select: { nome: true } },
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
      itens,
    });
  } catch (err) {
    console.error("ERRO PUBLIC ALMOXARIFADO ITENS:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_ITENS_ALMOXARIFADO" },
      { status: 500 }
    );
  }
}

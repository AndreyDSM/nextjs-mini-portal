import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";

/**
 * ==========================================
 * GET - ESTOQUE CONSOLIDADO (GERAL)
 * ==========================================
 */
export async function GET(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { searchParams } = new URL(req.url);

    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 10, 50);
    const skip = (page - 1) * limit;

    const search = searchParams.get("search");
    const categoriaId = searchParams.get("categoriaId");
    const localId = searchParams.get("localId");

    const where: any = {
      clienteId,
      ...(localId && { localId }),
      item: {
        ativo: true,
        excluidoEm: null,
        ...(categoriaId && { categoriaId }),
        ...(search && {
          OR: [
            { nome: { contains: search, mode: "insensitive" } },
            { codigo: { contains: search, mode: "insensitive" } },
          ],
        }),
      },
    };

    const [total, estoque] = await Promise.all([
      prisma.almoxarifadoEstoque.count({ where }),
      prisma.almoxarifadoEstoque.findMany({
        where,
        include: {
          item: {
            include: {
              categoria: true,
            },
          },
          local: true,
        },
        orderBy: {
          item: { nome: "asc" },
        },
        skip,
        take: limit,
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: estoque,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

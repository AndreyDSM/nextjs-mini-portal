import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";

export async function GET(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { searchParams } = new URL(req.url);

    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 10, 50);
    const skip = (page - 1) * limit;

    const itemId = searchParams.get("itemId");
    const localId = searchParams.get("localId");
    const tipo = searchParams.get("tipo");
    const dataInicio = searchParams.get("dataInicio");
    const dataFim = searchParams.get("dataFim");

    const where: any = {
      clienteId,
      ...(itemId && { itemId }),
      ...(localId && { localId }),
      ...(tipo && { tipo }),
      ...(dataInicio && dataFim && {
        dataMovimento: {
          gte: new Date(dataInicio),
          lte: new Date(dataFim),
        },
      }),
    };

    const [total, movimentos] = await Promise.all([
      prisma.almoxarifadoMovimento.count({ where }),
      prisma.almoxarifadoMovimento.findMany({
        where,
        include: {
          item: true,
          local: true,
          usuario: { select: { id: true, nome: true } },
        },
        orderBy: { dataMovimento: "desc" },
        skip,
        take: limit,
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: movimentos,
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

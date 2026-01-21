import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    // paginação
    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 10, 50);
    const skip = (page - 1) * limit;

    // filtros
    const search = searchParams.get("search")?.trim();

    const where: any = {
      ativo: true,
      ...(search
        ? {
            OR: [
              { nome: { contains: search } },
              { dominio: { contains: search } },
            ],
          }
        : {}),
    };

    const [total, clientes] = await Promise.all([
      prisma.cliente.count({ where }),
      prisma.cliente.findMany({
        where,
        skip,
        take: limit,
        orderBy: { nome: "asc" },
        select: {
          id: true,
          nome: true,
          dominio: true,
          logoUrl: true,
        },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: clientes,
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

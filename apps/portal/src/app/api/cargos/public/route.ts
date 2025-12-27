import { NextRequest, NextResponse } from "next/server";
import { prisma, TipoCargo } from "@brportais/prisma";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    // paginação
    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 10, 50);
    const skip = (page - 1) * limit;

    // filtros
    const search = searchParams.get("search") || undefined;
    const tipoParam = searchParams.get("tipo");

    const tipo =
      tipoParam && Object.values(TipoCargo).includes(tipoParam as TipoCargo)
        ? (tipoParam as TipoCargo)
        : undefined;

    const where: any = {
      ativo: true,
      excluidoEm: null,
      ...(tipo ? { tipo } : {}),
      ...(search
        ? {
            OR: [
              { nome: { contains: search } },
              { simbolo: { contains: search } },
            ],
          }
        : {}),
    };

    const [total, cargos] = await Promise.all([
      prisma.cargo.count({ where }),
      prisma.cargo.findMany({
        where,
        skip,
        take: limit,
        orderBy: { nome: "asc" },
        select: {
          id: true,
          nome: true,
          simbolo: true,
          tipo: true,
          atribuicoes: true,
          baseLegal: true,
          cargaHoraria: true,
        },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: cargos,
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

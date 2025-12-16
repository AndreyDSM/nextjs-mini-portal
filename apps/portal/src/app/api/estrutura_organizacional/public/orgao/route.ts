import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const url = new URL(req.url);

    // Paginação
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "10");
    const skip = (page - 1) * limit;

    // Filtros
    const nome = url.searchParams.get("nome") || undefined;
    const tipo = url.searchParams.get("tipo") || undefined;

    const where: any = {
      clienteId,
      ativo: true,
      excluidoEm: null,
    };

    if (nome) where.nome = { contains: nome, mode: "insensitive" };
    if (tipo) where.tipo = tipo;

    const [total, orgaos] = await Promise.all([
      prisma.organizacionalOrgao.count({ where }),
      prisma.organizacionalOrgao.findMany({
        where,
        include: {
          gestorAtual: true,
          subOrgaos: true,
          enderecos: {
            take: 1,
          },
          telefones: {
            take: 1,
          },
        },
        orderBy: { nome: "asc" },
        skip,
        take: limit,
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      total,
      orgaos,
    });
  } catch (err: any) {
    console.error("ERRO PUBLIC ORGAO LIST:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_ORGAOS" },
      { status: 500 }
    );
  }
}

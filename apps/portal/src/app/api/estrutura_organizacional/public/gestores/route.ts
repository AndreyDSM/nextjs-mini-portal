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
    const limit = parseInt(url.searchParams.get("limit") || "20");
    const skip = (page - 1) * limit;

    // Filtros
    const nome = url.searchParams.get("nome") || undefined;
    const cargo = url.searchParams.get("cargo") || undefined;
    const orgaoId = url.searchParams.get("orgaoId") || undefined;

    const where: any = {
      clienteId,
      ativo: true,
      excluidoEm: null,
    };

    if (nome) where.nome = { contains: nome, mode: "insensitive" };
    if (cargo) where.cargo = { contains: cargo, mode: "insensitive" };
    if (orgaoId) where.gestorOrgaos = { some: { orgaoId } };

    const [gestores, total] = await prisma.$transaction([
      prisma.organizacionalGestor.findMany({
        where,
        orderBy: { nome: "asc" },
        skip,
        take: limit,
      }),
      prisma.organizacionalGestor.count({ where }),
    ]);

    return NextResponse.json({
      sucesso: true,
      gestores,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err: any) {
    console.error("ERRO PUBLIC GESTORES:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_GESTORES" },
      { status: 500 }
    );
  }
}

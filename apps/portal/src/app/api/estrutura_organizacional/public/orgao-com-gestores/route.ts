import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;

    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page") || "1", 10);
    const limit = parseInt(url.searchParams.get("limit") || "10", 10);
    const search = url.searchParams.get("search") || "";

    const where: any = {
      clienteId,
      ativo: true,
      excluidoEm: null,
    };

    if (search) {
      where.OR = [
        { nome: { contains: search, insensitive: true } },
        { sigla: { contains: search, insensitive: true } },
      ];
    }

    const total = await prisma.organizacionalOrgao.count({ where });

    const orgaos = await prisma.organizacionalOrgao.findMany({
      where,
      include: {
        gestorAtual: true, 
        enderecos: {
          take: 1,
         
        },
        telefones: {
        },
      },
      orderBy: { nome: "asc" },
      skip: (page - 1) * limit,
      take: limit,
    });

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      sucesso: true,
      orgaos,
      pagination: { page, totalPages, total },
    });
  } catch (err: any) {
    console.error("ERRO PUBLIC ORGAOS COM GESTORES:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_ORGAOS" },
      { status: 500 }
    );
  }
}

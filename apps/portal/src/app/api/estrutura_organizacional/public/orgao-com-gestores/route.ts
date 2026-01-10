import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { resolvePublicTenant } from "@/core/tenants/resolvePublicTenant";
import { EntidadeEndereco } from "@prisma/client";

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
      ...(search && {
        OR: [
          { nome: { contains: search, mode: "insensitive" } },
          { sigla: { contains: search, mode: "insensitive" } },
        ],
      }),
    };

    const total = await prisma.orgao.count({ where });

    const orgaos = await prisma.orgao.findMany({
      where,
      include: {
        gestorAtual: true,
        telefones: true,
      },
      orderBy: { nome: "asc" },
      skip: (page - 1) * limit,
      take: limit,
    });

    // 🔹 BUSCA ENDEREÇOS POLIMÓRFICOS
    const orgaosComEndereco = await Promise.all(
      orgaos.map(async (orgao) => {
        const endereco = await prisma.endereco.findFirst({
          where: {
            entidadeTipo: EntidadeEndereco.ORGAO,
            entidadeId: orgao.id,
            ativo: true,
            excluidoEm: null,
          },
          orderBy: { criadoEm: "desc" },
        });

        return {
          ...orgao,
          endereco,
        };
      })
    );

    return NextResponse.json({
      sucesso: true,
      orgaos: orgaosComEndereco,
      pagination: {
        page,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error("ERRO PUBLIC ORGAOS:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_ORGAOS" },
      { status: 500 }
    );
  }
}

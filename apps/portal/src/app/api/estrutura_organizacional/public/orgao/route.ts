import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/core/tenants/resolvePublicTenant";
import { EntidadeEndereco } from "@prisma/client";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const url = new URL(req.url);

    const page = Number(url.searchParams.get("page") || 1);
    const limit = Number(url.searchParams.get("limit") || 10);
    const skip = (page - 1) * limit;

    const nome = url.searchParams.get("nome") || undefined;
    const tipo = url.searchParams.get("tipo") || undefined;

    const where: any = {
      clienteId,
      ativo: true,
      excluidoEm: null,
    };

    if (nome) where.nome = { contains: nome };
    if (tipo) where.tipo = tipo;

    const [total, orgaos] = await Promise.all([
      prisma.orgao.count({ where }),
      prisma.orgao.findMany({
        where,
        include: {
          gestorAtual: true,
          subOrgaos: true,
          telefones: { take: 1 },
        },
        orderBy: { nome: "asc" },
        skip,
        take: limit,
      }),
    ]);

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
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      orgaos: orgaosComEndereco,
    });
  } catch (err) {
    console.error("ERRO PUBLIC ORGAO LIST:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_ORGAOS" },
      { status: 500 }
    );
  }
}

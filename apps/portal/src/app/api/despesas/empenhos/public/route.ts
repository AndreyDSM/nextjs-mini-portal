import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/core/tenants/resolvePublicTenant";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const url = new URL(req.url);

    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "20");
    const skip = (page - 1) * limit;

    const ano = url.searchParams.get("ano");
    const credorId = url.searchParams.get("credorId");
    const texto = url.searchParams.get("texto");
    const dataInicial = url.searchParams.get("dataInicial");
    const dataFinal = url.searchParams.get("dataFinal");
    const valorMin = url.searchParams.get("valorMin");
    const valorMax = url.searchParams.get("valorMax");

    const where: any = {
      clienteId,
      excluidoEm: null,
    };

    if (ano) where.ano = Number(ano);
    if (credorId) where.credorId = credorId;

    if (texto) {
      where.OR = [
        { numeroEmpenho: { contains: texto } },
        { descricao: { contains: texto } },
      ];
    }

    if (dataInicial && dataFinal) {
      where.dataEmpenho = {
        gte: new Date(dataInicial),
        lte: new Date(dataFinal),
      };
    }

    if (valorMin && valorMax) {
      where.valorEmpenhado = {
        gte: Number(valorMin),
        lte: Number(valorMax),
      };
    }

    const [empenhos, total] = await prisma.$transaction([
      prisma.empenho.findMany({
        where,
        orderBy: { dataEmpenho: "desc" },
        skip,
        take: limit,
        select: {
          id: true,
          ano: true,
          numeroEmpenho: true,
          descricao: true,
          valorEmpenhado: true,
          saldoEmpenho: true,
          dataEmpenho: true,
          Credor: {
            select: {
              pessoa: {
                select: {
                  nome: true,
                  nomeFantasia: true,
                  documento: true,
                },
              },
            },
          },
        },
      }),
      prisma.empenho.count({ where }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: empenhos,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error("ERRO PUBLIC EMPENHOS:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_EMPENHOS" },
      { status: 500 }
    );
  }
}

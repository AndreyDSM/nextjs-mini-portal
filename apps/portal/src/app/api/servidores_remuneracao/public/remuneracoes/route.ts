import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const url = new URL(req.url);

    const pagina = Number(url.searchParams.get("pagina") || 1);
    const limite = Number(url.searchParams.get("limite") || 10);
    const mes = url.searchParams.get("mes");
    const ano = url.searchParams.get("ano");
    const cargo = url.searchParams.get("cargo");
    const orgao = url.searchParams.get("orgao");

    const skip = (pagina - 1) * limite;

    const where: any = {
      clienteId,
      publicado: true,
      ...(mes && { mes: Number(mes) }),
      ...(ano && { ano: Number(ano) }),
      ...(cargo || orgao
        ? {
            vinculo: {
              ...(cargo && { cargo: { nome: { contains: cargo } } }),
              ...(orgao && { orgao: { nome: { contains: orgao } } }),
            },
          }
        : {}),
    };

    const [total, registros] = await prisma.$transaction([
      prisma.servidorRemuneracao.count({ where }),
      prisma.servidorRemuneracao.findMany({
        where,
        skip,
        take: limite,
        orderBy: [{ ano: "desc" }, { mes: "desc" }],
        select: {
          mes: true,
          ano: true,
          remuneracaoBruta: true,
          descontos: true,
          remuneracaoLiquida: true,
          vinculo: {
            select: {
              servidor: {
                select: {
                  nome: true,
                  matricula: true,
                },
              },
              cargo: { select: { nome: true } },
              orgao: { select: { nome: true } },
            },
          },
        },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      pagination: {
        pagina,
        limite,
        total,
        totalPaginas: Math.ceil(total / limite),
      },
      remuneracoes: registros.map((r) => ({
        nomeServidor: r.vinculo.servidor.nome,
        matricula: r.vinculo.servidor.matricula,
        cargo: r.vinculo.cargo?.nome ?? null,
        orgao: r.vinculo.orgao?.nome ?? null,
        mes: r.mes,
        ano: r.ano,
        remuneracaoBruta: r.remuneracaoBruta,
        descontos: r.descontos,
        remuneracaoLiquida: r.remuneracaoLiquida,
      })),
    });
  } catch (err) {
    console.error("ERRO PUBLIC REMUNERACOES:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_REMUNERACOES" },
      { status: 500 }
    );
  }
}

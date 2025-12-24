export const runtime = "nodejs";

import prisma from "@brportais/prisma";
import { Parser } from "json2csv";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const url = new URL(req.url);

    const mes = url.searchParams.get("mes");
    const ano = url.searchParams.get("ano");
    const cargo = url.searchParams.get("cargo");
    const orgao = url.searchParams.get("orgao");

    const where: any = {
      clienteId,
      publicado: true,
      ...(mes && { mes: Number(mes) }),
      ...(ano && { ano: Number(ano) }),
      ...(cargo || orgao
        ? {
            vinculo: {
              ...(cargo && {
                cargo: { nome: { contains: cargo } },
              }),
              ...(orgao && {
                orgao: { nome: { contains: orgao } },
              }),
            },
          }
        : {}),
    };

    const dados = await prisma.servidorRemuneracao.findMany({
      where,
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
    });

    if (!dados.length) {
      return new NextResponse(null, { status: 204 });
    }

    const rows = dados.map((r) => ({
      nome_servidor: r.vinculo.servidor.nome,
      matricula: r.vinculo.servidor.matricula,
      cargo: r.vinculo.cargo?.nome ?? "",
      orgao: r.vinculo.orgao?.nome ?? "",
      mes: r.mes,
      ano: r.ano,
      remuneracao_bruta: r.remuneracaoBruta,
      descontos: r.descontos,
      remuneracao_liquida: r.remuneracaoLiquida,
    }));

    const parser = new Parser({
      fields: [
        { label: "Nome do Servidor", value: "nome_servidor" },
        { label: "Matrícula", value: "matricula" },
        { label: "Cargo", value: "cargo" },
        { label: "Órgão", value: "orgao" },
        { label: "Mês", value: "mes" },
        { label: "Ano", value: "ano" },
        { label: "Remuneração Bruta", value: "remuneracao_bruta" },
        { label: "Descontos", value: "descontos" },
        { label: "Remuneração Líquida", value: "remuneracao_liquida" },
      ],
    });

    const csv = parser.parse(rows);

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition":
          "attachment; filename=remuneracoes_publicas.csv",
      },
    });
  } catch (err) {
    console.error("ERRO EXPORT CSV:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_EXPORTAR_CSV_REMUNERACOES" },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { resolvePublicTenant } from "@/core/tenants/resolvePublicTenant";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const url = new URL(req.url);

    const itemId = url.searchParams.get("itemId") || undefined;
    const localId = url.searchParams.get("localId") || undefined;
    const tipo = url.searchParams.get("tipo") || undefined;
    const dataInicio = url.searchParams.get("dataInicio");
    const dataFim = url.searchParams.get("dataFim");

    const where: any = {
      clienteId,
      ...(itemId && { itemId }),
      ...(localId && { localId }),
      ...(tipo && { tipo }),
      ...(dataInicio || dataFim
        ? {
            criadoEm: {
              ...(dataInicio && { gte: new Date(dataInicio) }),
              ...(dataFim && { lte: new Date(dataFim) }),
            },
          }
        : {}),
    };

    const movimentacoes = await prisma.almoxarifadoMovimento.findMany({
      where,
      orderBy: { dataMovimento: "desc" },
      select: {
        dataMovimento: true,
        tipo: true,
        quantidade: true,
        saldoApos: true,
        item: { select: { nome: true, unidadeMedida: true } },
        local: { select: { nome: true } },
      },
    });

    const csvHeader = [
      "Data",
      "Tipo",
      "Item",
      "Unidade",
      "Quantidade",
      "Saldo Após",
      "Local",
    ];

    const csvRows = movimentacoes.map((m) => [
      m.dataMovimento.toISOString().split("T")[0],
      m.tipo,
      m.item.nome,
      m.item.unidadeMedida,
      m.quantidade.toString(),
      m.saldoApos.toString(),
      m.local.nome,
    ]);

    const csvContent =
      [csvHeader, ...csvRows]
        .map((row) =>
          row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
        )
        .join("\n");

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="almoxarifado_movimentacoes.csv"`,
      },
    });
  } catch (err) {
    console.error("ERRO CSV ALMOXARIFADO:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_GERAR_CSV_ALMOXARIFADO" },
      { status: 500 }
    );
  }
}

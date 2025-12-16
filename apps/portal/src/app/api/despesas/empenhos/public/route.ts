import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import prisma from "@brportais/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const { searchParams } = req.nextUrl;
    const pagina = Number(searchParams.get("pagina")) || 1;
    const limite = Number(searchParams.get("limite")) || 25;
    const ano = Number(searchParams.get("ano"));
    const credorId = searchParams.get("credorId");
    const dataInicial = searchParams.get("dataInicial");
    const dataFinal = searchParams.get("dataFinal");
    const valorMax = Number(searchParams.get("valorMax"));
    const valorMin = Number(searchParams.get("valorMin"));
    const texto = searchParams.get("texto") || "";
    const skip = (pagina - 1) * limite;

    const [despesas, total] = await prisma.$transaction([
      prisma.empenho.findMany({
        skip,
        take: limite,
        where: {
          OR: [{ numero: { contains: texto } }, { descricao: { contains: texto } }],
          ...(ano && { ano }),
          ...(credorId && { credorId }),
          ...(dataInicial &&
            dataFinal && {
              criadoEm: {
                gte: new Date(dataInicial),
                lte: new Date(dataFinal),
              },
            }),
          ...(valorMin &&
            valorMax && {
              valorEmpenhado: {
                gte: valorMin,
                lte: valorMax,
              },
            }),
          clienteId: clienteId,
        },
      }),
      prisma.empenho.count({
        where: { clienteId },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      despesas,
      pagina,
      limite,
      total,
      totalPages: Math.ceil(total / limite),
    });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { requireAdmin } from "@/src/core/auth/permissions";

export async function GET(req: NextRequest) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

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
    const numero = searchParams.get("numero");
    const skip = (pagina - 1) * limite;

    const [faqs, total] = await prisma.$transaction([
      prisma.empenho.findMany({
        where: {
          clienteId,
          ...(ano && { ano }),
          ...(credorId && { credorId }),
          ...(numero && { numero }),
          ...(dataInicial &&
            dataFinal && {
              criadoEm: {
                gte: new Date(dataInicial),
                lte: new Date(dataFinal),
              },
            }),
        },
        skip,
        take: limite,
      }),
      prisma.faq.count({
        where: { clienteId, excluidoEm: null },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      faqs,
      pagina,
      limite,
      total,
      totalPages: Math.ceil(total / limite),
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

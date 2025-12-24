import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function GET(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { searchParams } = new URL(req.url);

    const page = Number(searchParams.get("page") ?? 1);
    const limit = Number(searchParams.get("limit") ?? 10);
    const skip = (page - 1) * limit;

    const where: any = {
      clienteId,
    };

    if (searchParams.get("servidorId"))
      where.servidorId = searchParams.get("servidorId");

    if (searchParams.get("orgaoId"))
      where.orgaoId = searchParams.get("orgaoId");

    if (searchParams.get("cargoId"))
      where.cargoId = searchParams.get("cargoId");

    if (searchParams.get("ativo"))
      where.ativo = searchParams.get("ativo") === "true";

    const [total, vinculos] = await prisma.$transaction([
      prisma.servidorVinculo.count({ where }),
      prisma.servidorVinculo.findMany({
        where,
        skip,
        take: limit,
        orderBy: { inicio: "desc" },
        include: {
          servidor: { select: { nome: true } },
          cargo: { select: { nome: true } },
          orgao: { select: { nome: true } },
        },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      page,
      limit,
      total,
      data: vinculos,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

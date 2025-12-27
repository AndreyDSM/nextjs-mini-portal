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
    const search = url.searchParams.get("search") || undefined;
    const cargo = url.searchParams.get("cargo") || undefined;
    const orgao = url.searchParams.get("orgao") || undefined;

    const skip = (pagina - 1) * limite;

    const where: any = {
      clienteId,
      excluidoEm: null,
      ...(search && {
        OR: [
          { nome: { contains: search } },
          { matricula: { contains: search } },
        ],
      }),
      ...(cargo || orgao
        ? {
            vinculos: {
              some: {
                ativo: true,
                ...(cargo && {
                  cargo: { nome: { contains: cargo } },
                }),
                ...(orgao && {
                  orgao: { nome: { contains: orgao } },
                }),
              },
            },
          }
        : {}),
    };

    const [total, servidores] = await prisma.$transaction([
      prisma.servidor.count({ where }),
      prisma.servidor.findMany({
        where,
        skip,
        take: limite,
        orderBy: { nome: "asc" },
        select: {
          nome: true,
          matricula: true,
          vinculos: {
            where: { ativo: true },
            take: 1,
            select: {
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
      servidores: servidores.map((s) => ({
        nome: s.nome,
        matricula: s.matricula,
        cargo: s.vinculos[0]?.cargo.nome ?? null,
        orgao: s.vinculos[0]?.orgao.nome ?? null,
      })),
    });
  } catch (err: any) {
    console.error("ERRO PUBLIC SERVIDORES:", err);
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_LISTAR_SERVIDORES" },
      { status: 500 }
    );
  }
}

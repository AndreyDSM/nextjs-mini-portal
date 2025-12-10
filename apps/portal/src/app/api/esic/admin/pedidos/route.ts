import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { requireAdmin } from "@/src/core/auth/permissions";

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const url = new URL(req.url);

    const pagina = parseInt(url.searchParams.get("pagina") || "1", 10);
    const limite = parseInt(url.searchParams.get("limite") || "10", 10);
    const status = url.searchParams.get("status") || undefined;
    const search = url.searchParams.get("search") || undefined;

    const skip = (pagina - 1) * limite;

    const where: any = {
      clienteId,
      ...(status ? { status } : {}),
      ...(search
        ? {
            OR: [
              { protocolo: { contains: search } },
              { assunto: { contains: search } },
              { nome: { contains: search } },
            ],
          }
        : {}),
    };

    // ========================
    // TOTAL DE REGISTROS
    // ========================
    const total = await prisma.esicPedido.count({ where });

    // ========================
    // LISTAGEM PAGINADA
    // ========================
    const pedidos = await prisma.esicPedido.findMany({
      where,
      orderBy: { dataCriacao: "desc" },
      skip,
      take: limite,
      select: {
        id: true,
        protocolo: true,
        assunto: true,
        nome: true,
        email: true,
        telefone: true,
        descricao: true,
        status: true,
        prazoResposta: true,
        dataCriacao: true,
        anonimo: true,
      },
    });    

    const totalPaginas = Math.ceil(total / limite);

    return NextResponse.json({
      sucesso: true,
      pedidos,
      pagina,
      limite,
      total,
      totalPaginas,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

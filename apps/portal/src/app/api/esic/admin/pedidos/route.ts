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
    const status = url.searchParams.get("status") ?? undefined;
    const search = url.searchParams.get("search") ?? undefined;

    const pedidos = await prisma.esicPedido.findMany({
      where: {
        clienteId,
        status: status as any,
        OR: search
          ? [
              { protocolo: { contains: search } },
              { assunto: { contains: search } },
              { nome: { contains: search } },
            ]
          : undefined,
      },
      orderBy: { dataCriacao: "desc" },
      select: {
        id: true,
        protocolo: true,
        assunto: true,
        nome: true,
        status: true,
        prazoResposta: true,
        dataCriacao: true,
      },
    });

    return NextResponse.json({ sucesso: true, pedidos });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

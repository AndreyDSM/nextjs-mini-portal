import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function PATCH(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;

    const url = new URL(req.url);
    const pathParts = url.pathname.split("/");
    const vinculoId = pathParts[pathParts.length - 2];

    if (!vinculoId) {
      return NextResponse.json(
        { sucesso: false, erro: "VINCULO_ID_NAO_INFORMADO" },
        { status: 400 }
      );
    }

    const { fim } = await req.json();

    await prisma.servidorVinculo.update({
      where: {
        id: vinculoId,
      },
      data: {
        ativo: false,
        fim: fim ? new Date(fim) : new Date(),
      },
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

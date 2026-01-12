import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

export async function PATCH(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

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

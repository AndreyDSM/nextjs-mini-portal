import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    const { id } = await context.params;

    const pedido = await prisma.esicPedido.findFirst({
      where: { id, clienteId },
    });

    if (!pedido) {
      return NextResponse.json(
        { sucesso: false, erro: "PEDIDO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    await prisma.esicPedido.update({
      where: { id },
      data: {
        status: "ENCERRADO",
        dataEncerramento: new Date(),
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

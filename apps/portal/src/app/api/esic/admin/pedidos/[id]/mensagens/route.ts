import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {

  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId } = auth; 

  const { id } = await context.params;

  const body = await req.json();

  if (!body.texto?.trim()) {
    return NextResponse.json(
      { sucesso: false, erro: "Texto obrigatório" },
      { status: 400 }
    );
  }

  const pedido = await prisma.esicPedido.findFirst({
    where: { id, clienteId },
  });

  if (!pedido) {
    return NextResponse.json(
      { sucesso: false, erro: "PEDIDO_NAO_ENCONTRADO_OU_FORA_DO_TENANT" },
      { status: 404 }
    );
  }

  const msg = await prisma.esicMensagem.create({
    data: {
      pedidoId: id,
      texto: body.texto,
      tipo: "ADMIN",
    },
  });

  return NextResponse.json({ sucesso: true, mensagem: msg });
}

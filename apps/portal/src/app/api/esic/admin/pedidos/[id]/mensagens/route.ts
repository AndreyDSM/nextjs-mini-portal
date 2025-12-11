import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;
  const { clienteId } = tenant;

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

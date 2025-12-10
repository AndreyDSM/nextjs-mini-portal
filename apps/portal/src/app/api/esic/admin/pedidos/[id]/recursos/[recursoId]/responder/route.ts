import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schema = z.object({
  resposta: z.string().min(10),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string; recursoId: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const { id, recursoId } = await context.params;
    const body = schema.parse(await req.json());

    const recurso = await prisma.esicRecurso.findFirst({
      where: { id: recursoId, pedidoId: id },
      include: { pedido: true },
    });

    if (!recurso || recurso.pedido.clienteId !== clienteId) {
      return NextResponse.json(
        { sucesso: false, erro: "RECURSO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    await prisma.esicRecurso.update({
      where: { id: recursoId },
      data: {
        resposta: body.resposta,
        dataResposta: new Date(),
        status: "RESPONDIDO",
        usuarioId: admin.usuarioId
      },
    });

    // Atualiza status do pedido
    await prisma.esicPedido.update({
      where: { id },
      data: {
        status: recurso.nivel === 1 ? "RECURSO_1" : "RECURSO_2",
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

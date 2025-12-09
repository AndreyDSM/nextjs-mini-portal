import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schema = z.object({
  justificativa: z.string().min(10),
  nome: z.string().optional(),
  email: z.string().email().optional(),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    // TENANT
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const { id } = await context.params;
    const body = schema.parse(await req.json());

    // Validar se pedido existe e pertence ao tenant
    const pedido = await prisma.esicPedido.findFirst({
      where: { id, clienteId },
      select: { id: true, status: true, recursos: true },
    });

    if (!pedido) {
      return NextResponse.json(
        { sucesso: false, erro: "PEDIDO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    // Definir nível do recurso automaticamente
    const nivel = pedido.recursos.length === 0 ? 1 : 2;

    const recurso = await prisma.esicRecurso.create({
      data: {
        pedidoId: id,
        nivel,
        justificativa: body.justificativa,
        solicitanteNome: body.nome ?? null,
        solicitanteEmail: body.email ?? null,
      },
    });

    return NextResponse.json({ sucesso: true, recurso }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

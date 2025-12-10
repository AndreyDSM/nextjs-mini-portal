import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { requireAdmin } from "@/src/core/auth/permissions";
import { z } from "zod";

const schema = z.object({
  dias: z.number().min(1).max(20),
  justificativa: z.string().min(5),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const { id } = await context.params;
    const body = schema.parse(await req.json());

    const pedido = await prisma.esicPedido.findFirst({
      where: { id, clienteId },
    });

    if (!pedido) {
      return NextResponse.json(
        { sucesso: false, erro: "PEDIDO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    const novoPrazo = new Date(
      pedido.prazoResposta.getTime() + body.dias * 24 * 60 * 60 * 1000
    );

    await prisma.esicPedido.update({
      where: { id },
      data: {
        prorrogado: true,
        justificativaProrrogacao: body.justificativa,
        prazoResposta: novoPrazo,
        status: "EM_ANALISE",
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

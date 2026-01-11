import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schema = z.object({
  texto: z.string().min(5),
  anexos: z.any().optional(),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
  
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 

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

    // Criar resposta
    await prisma.esicResposta.create({
      data: {
        pedidoId: id,
        texto: body.texto,
        anexos: body.anexos ?? null,
        usuarioId
    },
    });

    await prisma.esicPedido.update({
      where: { id },
      data: {
        resposta: body.texto,
        anexosResposta: body.anexos ?? null,
        dataResposta: new Date(),
        status: "RESPONDIDO",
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

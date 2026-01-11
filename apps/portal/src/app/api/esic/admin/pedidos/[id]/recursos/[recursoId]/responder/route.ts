import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schema = z.object({
  resposta: z.string().min(10),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string; recursoId: string }> }
) {
  try {
 
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 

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
        usuarioId
      },
    });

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

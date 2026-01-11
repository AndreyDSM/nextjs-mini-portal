import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { requireTenantAdmin } from "@/core/auth/permissions";
import {prisma} from "@brportais/prisma";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const statusSchema = z.object({
  ativo: z.boolean(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ servidorId: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    const { servidorId } = await context.params;

    const body = statusSchema.parse(await req.json());

    await prisma.servidor.update({
      where: { id: servidorId },
      data: { ativo: body.ativo },
    });

    if (!body.ativo) {
      await prisma.servidorVinculo.updateMany({
        where: {
          servidorId,
          clienteId,
          ativo: true,
        },
        data: {
          ativo: false,
          fim: new Date(),
        },
      });
    }

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

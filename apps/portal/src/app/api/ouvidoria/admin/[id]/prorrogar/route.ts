import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schema = z.object({
  dias: z.number().min(1),
  justificativa: z.string().min(3),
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
    
    const { clienteId } = auth; 

    const { id } = await context.params;

    const registro = await prisma.manifestacao.findFirst({
      where: { id, clienteId },
      select: { id: true },
    });

    if (!registro) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "MANIFESTACAO_NAO_ENCONTRADA_OU_FORA_DO_TENANT",
        },
        { status: 404 }
      );
    }

    const data = schema.parse(await req.json());
    const prazoResposta = new Date(Date.now() + data.dias * 24 * 60 * 60 * 1000);

    const manifestacao = await prisma.manifestacao.update({
      where: { id },
      data: {
        prorrogado: true,
        justificativaProrrogacao: data.justificativa,
        prazoResposta,
      },
    });

    return NextResponse.json({ sucesso: true, manifestacao });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

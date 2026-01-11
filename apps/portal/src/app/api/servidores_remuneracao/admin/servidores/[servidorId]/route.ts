import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { TipoVinculo } from "@brportais/prisma";

import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const updateSchema = z.object({
    cargoId: z.string().uuid(),
    orgaoId: z.string().uuid(),
    tipoVinculo: z.nativeEnum(TipoVinculo),
    dataInicio: z.string().optional(),
});

export async function GET(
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

    const servidor = await prisma.servidor.findFirst({
      where: {
        id: servidorId,
        clienteId,
        excluidoEm: null,
      },
      select: {
        id: true,
        nome: true,
        matricula: true,
        ativo: true,
        criadoEm: true,
        vinculos: {
          orderBy: { inicio: "desc" },
          select: {
            id: true,
            tipoVinculo: true,
            inicio: true,
            fim: true,
            ativo: true,
            cargo: { select: { id: true, nome: true } },
            orgao: { select: { id: true, nome: true } },
          },
        },
      },
    });

    if (!servidor) {
      return NextResponse.json(
        { sucesso: false, erro: "Servidor não encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, servidor });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}


export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ servidorId: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 

    const { servidorId } = await context.params;

    const body = updateSchema.parse(await req.json());

    await prisma.$transaction(async (tx) => {
      await tx.servidorVinculo.updateMany({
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

      await tx.servidorVinculo.create({
        data: {
          clienteId,
          usuarioId,
          servidorId,
          cargoId: body.cargoId,
          orgaoId: body.orgaoId,
          tipoVinculo: body.tipoVinculo,
          inicio: body.dataInicio
            ? new Date(body.dataInicio)
            : new Date(),
          ativo: true,
        },
      });
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

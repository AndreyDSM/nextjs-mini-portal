import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { z } from "zod";
import { GLOBAL_ROLES, MODULE_PERMISSIONS } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schema = z.object({
  itemId: z.string().uuid(),
  localId: z.string().uuid(),
  quantidade: z.number().int().positive(),
  observacao: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_E_USUARIO,
      modulo: "ALMOXARIFADO",
      moduloPerfis: MODULE_PERMISSIONS.ALMOXARIFADO.OPERAR,
    });

    if (auth instanceof NextResponse) return auth;

    const { clienteId } = auth;
    const body = schema.parse(await req.json());

    await prisma.$transaction(async (tx) => {
      const estoque = await tx.almoxarifadoEstoque.upsert({
        where: {
          itemId_localId: {
            itemId: body.itemId,
            localId: body.localId,
          },
        },
        update: {
          quantidade: { increment: body.quantidade },
        },
        create: {
          clienteId,
          itemId: body.itemId,
          localId: body.localId,
          quantidade: body.quantidade,
        },
      });

      await tx.almoxarifadoMovimento.create({
        data: {
          clienteId,
          itemId: body.itemId,
          localId: body.localId,
          tipo: "ENTRADA",
          quantidade: body.quantidade,
          saldoApos: estoque.quantidade,
          observacao: body.observacao,
        },
      });
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { sucesso: false, erro: "DADOS_INVALIDOS" },
        { status: 400 }
      );
    }
  
    if (err.message === "SALDO_NEGATIVO_INVALIDO") {
      return NextResponse.json(
        { sucesso: false, erro: "SALDO_NEGATIVO_INVALIDO" },
        { status: 400 }
      );
    }
  
    return NextResponse.json(
      { sucesso: false, erro: "ERRO_AO_REGISTRAR_MOVIMENTO" },
      { status: 500 }
    );
  }
  
}

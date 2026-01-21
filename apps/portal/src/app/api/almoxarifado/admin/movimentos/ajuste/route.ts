import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { z } from "zod";
import { GLOBAL_ROLES, MODULE_PERMISSIONS } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schema = z.object({
  itemId: z.string().uuid(),
  localId: z.string().uuid(),
  quantidade: z.number().int(),
  observacao: z
    .string()
    .min(5, "Observação deve ter pelo menos 5 caracteres")
    .optional(),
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
      const estoque = await tx.almoxarifadoEstoque.findUnique({
        where: {
          itemId_localId: {
            itemId: body.itemId,
            localId: body.localId,
          },
        },
      });

      const saldoAtual = estoque?.quantidade ?? 0;
      const novoSaldo = saldoAtual + body.quantidade;

      if (novoSaldo < 0) {
        throw new Error("SALDO_NEGATIVO_INVALIDO");
      }

      if (estoque) {
        await tx.almoxarifadoEstoque.update({
          where: { id: estoque.id },
          data: { quantidade: novoSaldo },
        });
      } else {
        await tx.almoxarifadoEstoque.create({
          data: {
            clienteId,
            itemId: body.itemId,
            localId: body.localId,
            quantidade: novoSaldo,
          },
        });
      }

      await tx.almoxarifadoMovimento.create({
        data: {
          clienteId,
          itemId: body.itemId,
          localId: body.localId,
          tipo: "AJUSTE",
          quantidade: body.quantidade,
          saldoApos: novoSaldo,
          observacao: body.observacao,
        },
      });
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 400 }
    );
  }
}

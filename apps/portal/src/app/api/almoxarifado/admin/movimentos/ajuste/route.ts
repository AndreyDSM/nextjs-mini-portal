import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";

const schema = z.object({
  itemId: z.string().uuid(),
  localId: z.string().uuid(),
  quantidade: z.number().int(),
  observacao: z.string().min(5),
});

export async function POST(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId, usuarioId } = tenant;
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
          usuarioId,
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

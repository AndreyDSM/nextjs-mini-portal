import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";

const schema = z.object({
  itemId: z.string().uuid(),
  localId: z.string().uuid(),
  quantidade: z.number().int().positive(),
  observacao: z.string().optional(),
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

      if (!estoque || estoque.quantidade < body.quantidade) {
        throw new Error("ESTOQUE_INSUFICIENTE");
      }

      const novoSaldo = estoque.quantidade - body.quantidade;

      await tx.almoxarifadoEstoque.update({
        where: { id: estoque.id },
        data: { quantidade: novoSaldo },
      });

      await tx.almoxarifadoMovimento.create({
        data: {
          clienteId,
          itemId: body.itemId,
          localId: body.localId,
          tipo: "SAIDA",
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

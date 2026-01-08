import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";

const schema = z.object({
  itemId: z.string().uuid(),
  localId: z.string().uuid(),
  quantidade: z.number().int().positive(),
  contratoId: z.string().uuid().optional(),
  empenhoId: z.string().uuid().optional(),
  despesaId: z.string().uuid().optional(),
  fornecedorId: z.string().uuid().optional(),
  observacao: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId, usuarioId } = tenant;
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
          contratoId: body.contratoId,
          empenhoId: body.empenhoId,
          despesaId: body.despesaId,
          fornecedorId: body.fornecedorId,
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

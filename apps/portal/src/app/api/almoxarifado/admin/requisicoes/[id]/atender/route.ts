import { NextRequest, NextResponse } from "next/server";
import {
  prisma,
  AlmoxarifadoStatusRequisicao,
  AlmoxarifadoTipoMovimento,
} from "@brportais/prisma";
import { GLOBAL_ROLES, MODULE_PERMISSIONS } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

import { z } from "zod";

const atenderSchema = z.object({
  observacao: z.string().optional(),
  itens: z.array(
    z.object({
      itemId: z.string().uuid(),
      localId: z.string().uuid(),
      quantidade: z.number().int().positive(),
    })
  ).min(1),
});


export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_E_USUARIO,
      modulo: "ALMOXARIFADO",
      moduloPerfis: MODULE_PERMISSIONS.ALMOXARIFADO.OPERAR,
    });

    if (auth instanceof NextResponse) return auth;

    const body = atenderSchema.parse(await req.json());

    const { clienteId, usuarioId } = auth;
    const { id } = await context.params;

    await prisma.$transaction(async (tx) => {
      // 1️⃣ Buscar requisição aprovada
      const requisicao = await tx.almoxarifadoRequisicao.findFirst({
        where: {
          id,
          clienteId,
          status: AlmoxarifadoStatusRequisicao.APROVADA,
        },
        include: {
          itens: true,
        },
      });

      if (!requisicao) {
        throw new Error("REQUISICAO_NAO_APROVADA");
      }

      // 2️⃣ Processar itens DO PAYLOAD
      for (const item of body.itens) {
        const reqItem = requisicao.itens.find(
          (i) => i.itemId === item.itemId
        );

        if (!reqItem) {
          throw new Error("ITEM_NAO_PERTENCE_REQUISICAO");
        }

        const restante =
          reqItem.quantidadeSolicitada - reqItem.quantidadeAtendida;

        if (item.quantidade > restante) {
          throw new Error("QUANTIDADE_EXCEDE_SOLICITADA");
        }

        // 🔎 Buscar estoque CORRETAMENTE
        const estoque = await tx.almoxarifadoEstoque.findUnique({
          where: {
            itemId_localId: {
              itemId: item.itemId,
              localId: item.localId,
            },
          },
        });

        if (!estoque || estoque.quantidade < item.quantidade) {
          throw new Error("ESTOQUE_INSUFICIENTE");
        }

        const novoSaldo = estoque.quantidade - item.quantidade;

        // 🔻 Atualiza estoque
        await tx.almoxarifadoEstoque.update({
          where: { id: estoque.id },
          data: { quantidade: novoSaldo },
        });

        // 🧾 Movimento
        await tx.almoxarifadoMovimento.create({
          data: {
            clienteId,
            itemId: item.itemId,
            localId: item.localId,
            tipo: AlmoxarifadoTipoMovimento.SAIDA,
            quantidade: item.quantidade,
            saldoApos: novoSaldo,
            motivo: "REQUISICAO",
            observacao: body.observacao,
            usuarioId,
          },
        });

        // 🧮 Atualiza item da requisição
        await tx.almoxarifadoRequisicaoItem.update({
          where: { id: reqItem.id },
          data: {
            quantidadeAtendida: {
              increment: item.quantidade,
            },
          },
        });
      }

      // 3️⃣ Finaliza requisição
      await tx.almoxarifadoRequisicao.update({
        where: { id },
        data: {
          status: AlmoxarifadoStatusRequisicao.ATENDIDA,
          atendidoPorId: usuarioId,
          atendidoEm: new Date(),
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

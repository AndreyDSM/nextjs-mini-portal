import { NextRequest, NextResponse } from "next/server";
import {
  prisma,
  AlmoxarifadoStatusRequisicao,
  AlmoxarifadoTipoMovimento,
} from "@brportais/prisma";
import { GLOBAL_ROLES, MODULE_PERMISSIONS } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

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

      // 2️⃣ Processar itens
      for (const item of requisicao.itens) {
        const quantidadeRestante =
          item.quantidadeSolicitada - item.quantidadeAtendida;

        if (quantidadeRestante <= 0) continue;

        const estoque = await tx.almoxarifadoEstoque.findUnique({
          where: {
            itemId_localId: {
              itemId: item.itemId,
              localId: item.localId,
            },
          },
        });

        if (!estoque || estoque.quantidade < quantidadeRestante) {
          throw new Error(
            `ESTOQUE_INSUFICIENTE_ITEM_${item.itemId}`
          );
        }

        const novoSaldo = estoque.quantidade - quantidadeRestante;

        // 🔻 Atualiza estoque
        await tx.almoxarifadoEstoque.update({
          where: { id: estoque.id },
          data: { quantidade: novoSaldo },
        });

        // 🧾 Registra movimento
        await tx.almoxarifadoMovimento.create({
          data: {
            clienteId,
            itemId: item.itemId,
            localId: item.localId,
            tipo: AlmoxarifadoTipoMovimento.SAIDA,
            quantidade: quantidadeRestante,
            saldoApos: novoSaldo,
            motivo: "REQUISICAO",
            observacao: "Atendimento de requisição",
          },
        });

        // 🧮 Atualiza item atendido
        await tx.almoxarifadoRequisicaoItem.update({
          where: { id: item.id },
          data: {
            quantidadeAtendida: {
              increment: quantidadeRestante,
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

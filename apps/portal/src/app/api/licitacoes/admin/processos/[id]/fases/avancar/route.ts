import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

const ORDEM_FASES = [
  "EDITAL",
  "HABILITACAO",
  "JULGAMENTO",
  "HOMOLOGACAO",
] as const;

type FaseTipo = typeof ORDEM_FASES[number];

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id: processoId } = await context.params;

    const faseAtual = await prisma.licitacaoFase.findFirst({
      where: {
        processoId,
        clienteId,
        ativa: true,
      },
    });

    if (!faseAtual) {
      return NextResponse.json(
        { sucesso: false, erro: "Nenhuma fase ativa encontrada." },
        { status: 400 }
      );
    }

    const indiceAtual = ORDEM_FASES.indexOf(faseAtual.tipo as FaseTipo);

    if (indiceAtual === -1 || indiceAtual === ORDEM_FASES.length - 1) {
      return NextResponse.json(
        { sucesso: false, erro: "Não há próxima fase disponível." },
        { status: 400 }
      );
    }

    const proximaFase = ORDEM_FASES[indiceAtual + 1];

    const resultado = await prisma.$transaction([
      // encerra fase atual
      prisma.licitacaoFase.update({
        where: { id: faseAtual.id },
        data: {
          ativa: false,
          encerradaEm: new Date(),
        },
      }),

      // abre próxima fase
      prisma.licitacaoFase.create({
        data: {
          clienteId,
          processoId,
          tipo: proximaFase,
          ativa: true,
          abertaEm: new Date(),
        },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      mensagem: `Fase alterada de ${faseAtual.tipo} para ${proximaFase}`,
      data: {
        faseEncerrada: resultado[0],
        faseAberta: resultado[1],
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: "Erro ao avançar fase." },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function POST(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId, usuarioId } = tenant;
    const body = await req.json();

    const {
      processoId,
      participanteId,
      itemId,
      loteId,
      valor,
    } = body;

    if (!processoId || !participanteId || !valor) {
      return NextResponse.json(
        { sucesso: false, erro: "Campos obrigatórios não informados." },
        { status: 400 }
      );
    }

    if (!itemId && !loteId) {
      return NextResponse.json(
        { sucesso: false, erro: "Informe itemId ou loteId." },
        { status: 400 }
      );
    }

    const participante = await prisma.licitacaoParticipante.findFirst({
      where: {
        id: participanteId,
        clienteId,
        processoId,
        ativo: true,
        excluidoEm: null,
        habilitado: true,
      },
    });

    if (!participante) {
      return NextResponse.json(
        { sucesso: false, erro: "Participante não habilitado." },
        { status: 400 }
      );
    }

    const proposta = await prisma.licitacaoProposta.create({
      data: {
        clienteId,
        usuarioId,
        participanteId,
        processoId,
        itemId: itemId ?? null,
        loteId: loteId ?? null,
        valor,
      },
    });

    return NextResponse.json(
      { sucesso: true, data: proposta },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const ORDEM_FASES = ["EDITAL", "HABILITACAO", "JULGAMENTO", "HOMOLOGACAO"];

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string; fase: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 
    const { id: processoId, fase } = await context.params;

    if (!ORDEM_FASES.includes(fase)) {
      return NextResponse.json(
        { sucesso: false, erro: "Fase inválida." },
        { status: 400 }
      );
    }

    const faseAtiva = await prisma.licitacaoFase.findFirst({
      where: {
        processoId,
        clienteId,
        ativa: true,
      },
    });

    if (faseAtiva) {
      return NextResponse.json(
        { sucesso: false, erro: "Já existe uma fase ativa." },
        { status: 409 }
      );
    }

    const fases = await prisma.licitacaoFase.findMany({
      where: { processoId, clienteId },
      orderBy: { criadoEm: "asc" },
    });

    const ultimaFase = fases.at(-1);

    if (ultimaFase) {
      const indiceAtual = ORDEM_FASES.indexOf(fase);
      const indiceEsperado =
        ORDEM_FASES.indexOf(ultimaFase.tipo) + 1;

      if (indiceAtual !== indiceEsperado) {
        return NextResponse.json(
          {
            sucesso: false,
            erro: `Ordem inválida. Próxima fase esperada: ${ORDEM_FASES[indiceEsperado]}`,
          },
          { status: 400 }
        );
      }
    } else if (fase !== "EDITAL") {
      return NextResponse.json(
        { sucesso: false, erro: "A primeira fase deve ser EDITAL." },
        { status: 400 }
      );
    }

    const novaFase = await prisma.licitacaoFase.create({
      data: {
        clienteId,
        usuarioId,
        processoId,
        tipo: fase as any,
        abertaEm: new Date(),
        ativa: true,
      },
    });

    return NextResponse.json({
      sucesso: true,
      data: novaFase,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

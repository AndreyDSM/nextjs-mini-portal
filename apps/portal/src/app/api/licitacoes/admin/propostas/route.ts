import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

/**
 * ==========================
 * POST – CRIAR PROPOSTA
 * ==========================
 */
export async function POST(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 
    const body = await req.json();

    const {
      processoId,
      participanteId,
      itemId,
      loteId,
      valor,
    } = body;

    // ------------------------
    // Validações básicas
    // ------------------------
    if (!processoId || !participanteId || !valor) {
      return NextResponse.json(
        { sucesso: false, erro: "Campos obrigatórios não informados." },
        { status: 400 }
      );
    }

    // Deve informar SOMENTE item OU lote
    if ((!itemId && !loteId) || (itemId && loteId)) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "Informe apenas itemId OU loteId.",
        },
        { status: 400 }
      );
    }

    // ------------------------
    // Valida participante
    // ------------------------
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

    // ------------------------
    // Criação (banco garante unicidade)
    // ------------------------
    try {
      const proposta = await prisma.licitacaoProposta.create({
        data: {
          clienteId,
          usuarioId,
          participanteId,
          processoId,
          licitacaoItemId: itemId ?? null,
          licitacaoLoteId: loteId ?? null,
          valor,
        },
      });

      return NextResponse.json(
        { sucesso: true, data: proposta },
        { status: 201 }
      );
    } catch (err: any) {
      // Violação de UNIQUE (item OU lote)
      if (err.code === "P2002") {
        return NextResponse.json(
          {
            sucesso: false,
            erro: "Este participante já enviou proposta para este item/lote.",
          },
          { status: 400 }
        );
      }

      throw err;
    }
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

/**
 * ==========================
 * GET – LISTAR PROPOSTAS
 * ==========================
 */
export async function GET(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { searchParams } = new URL(req.url);
    const processoId = searchParams.get("processoId");

    if (!processoId) {
      return NextResponse.json(
        { sucesso: false, erro: "processoId é obrigatório." },
        { status: 400 }
      );
    }

    const propostas = await prisma.licitacaoProposta.findMany({
      where: { processoId },
      include: {
        participante: true,
        item: true,
        lote: true,
      },
      orderBy: { valor: "asc" },
    });

    return NextResponse.json({
      sucesso: true,
      data: propostas, // sempre array
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

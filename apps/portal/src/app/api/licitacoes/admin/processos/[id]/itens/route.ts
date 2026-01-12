import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

/**
 * GET - Listar itens do processo
 */
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { id: processoId } = await context.params;

    const itens = await prisma.licitacaoItem.findMany({
      where: {
        processoId,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      orderBy: { criadoEm: "asc" },
      include: {
        lote: true,
      },
    });

    return NextResponse.json({ sucesso: true, data: itens });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

/**
 * POST - Criar item
 */
export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 
    const { id: processoId } = await context.params;
    const body = await req.json();

    const {
      loteId,
      descricao,
      quantidade,
      unidade,
      valorEstimado,
    } = body;

    if (!descricao || !quantidade || !unidade || !valorEstimado) {
      return NextResponse.json(
        { sucesso: false, erro: "Campos obrigatórios não informados." },
        { status: 400 }
      );
    }

    // Se informou lote, valida se pertence ao processo
    if (loteId) {
      const lote = await prisma.licitacaoLote.findFirst({
        where: {
          id: loteId,
          processoId,
          clienteId,
          ativo: true,
          excluidoEm: null,
        },
      });

      if (!lote) {
        return NextResponse.json(
          { sucesso: false, erro: "Lote inválido para este processo." },
          { status: 400 }
        );
      }
    }

    const item = await prisma.licitacaoItem.create({
      data: {
        clienteId,
        usuarioId,
        processoId,
        loteId: loteId ?? null,
        descricao,
        quantidade,
        unidade,
        valorEstimado,
      },
    });

    return NextResponse.json(
      { sucesso: true, data: item },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}


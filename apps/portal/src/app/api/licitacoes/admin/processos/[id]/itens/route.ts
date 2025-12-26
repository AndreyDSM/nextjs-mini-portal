import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

/**
 * GET - Listar itens do processo
 */
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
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
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId, usuarioId } = tenant;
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


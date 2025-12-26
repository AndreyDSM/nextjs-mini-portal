import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

/**
 * GET - Listar lotes do processo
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

    const lotes = await prisma.licitacaoLote.findMany({
      where: {
        processoId,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      orderBy: { numero: "asc" },
    });

    return NextResponse.json({ sucesso: true, data: lotes });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

/**
 * POST - Criar lote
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

    const { numero, descricao, valorEstimado } = body;

    if (!numero || !descricao) {
      return NextResponse.json(
        { sucesso: false, erro: "Número e descrição são obrigatórios." },
        { status: 400 }
      );
    }

    const existente = await prisma.licitacaoLote.findFirst({
      where: {
        processoId,
        numero,
        ativo: true,
        excluidoEm: null,
      },
    });

    if (existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Já existe um lote com esse número." },
        { status: 409 }
      );
    }

    const loteExcluido = await prisma.licitacaoLote.findFirst({
      where: {
        processoId,
        numero,
        clienteId,
        ativo: false,
        excluidoEm: { not: null },
      },
    });
    
    if (loteExcluido) {
      const reativado = await prisma.licitacaoLote.update({
        where: { id: loteExcluido.id },
        data: {
          ativo: true,
          excluidoEm: null,
          descricao,
          valorEstimado,
        },
      });
    
      return NextResponse.json({ sucesso: true, data: reativado });
    }
    

    const lote = await prisma.licitacaoLote.create({
      data: {
        clienteId,
        usuarioId,
        processoId,
        numero,
        descricao,
        valorEstimado,
      },
    });

    return NextResponse.json(
      { sucesso: true, data: lote },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

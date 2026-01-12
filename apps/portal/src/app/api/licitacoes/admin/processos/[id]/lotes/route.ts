import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

/**
 * GET - Listar lotes do processo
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
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 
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

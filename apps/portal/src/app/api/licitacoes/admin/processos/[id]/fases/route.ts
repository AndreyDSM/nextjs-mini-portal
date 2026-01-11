import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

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

    const fases = await prisma.licitacaoFase.findMany({
      where: {
        processoId,
        clienteId,
      },
      orderBy: { criadoEm: "asc" },
    });

    return NextResponse.json({
      sucesso: true,
      data: fases,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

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
    const { tipo } = body;

    if (!tipo) {
      return NextResponse.json(
        { sucesso: false, erro: "Tipo da fase é obrigatório." },
        { status: 400 }
      );
    }

    const faseExistente = await prisma.licitacaoFase.findFirst({
      where: {
        processoId,
        tipo,
      },
    });

    if (faseExistente) {
      return NextResponse.json(
        { sucesso: false, erro: "Fase já existente para este processo." },
        { status: 409 }
      );
    }

    await prisma.licitacaoFase.updateMany({
      where: {
        processoId,
        ativa: true,
      },
      data: {
        ativa: false,
        encerradaEm: new Date(),
      },
    });

    const fase = await prisma.licitacaoFase.create({
      data: {
        clienteId,
        usuarioId,
        processoId,
        tipo,
        ativa: true,
        abertaEm: new Date(),
      },
    });

    return NextResponse.json(
      { sucesso: true, data: fase },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Erro ao criar fase:", err);
    return NextResponse.json(
      { sucesso: false, erro: "Erro inesperado ao criar fase." },
      { status: 500 }
    );
  }
}
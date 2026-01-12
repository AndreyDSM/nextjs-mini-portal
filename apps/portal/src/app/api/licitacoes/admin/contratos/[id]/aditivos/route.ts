// src/app/api/licitacoes/admin/contratos/[id]/aditivos/route.ts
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
    const { id: contratoId } = await context.params;

    const aditivos = await prisma.contratoAditivoPNCP.findMany({
      where: {
        contratoId,
        clienteId,
      },
      orderBy: { criadoEm: "asc" },
    });

    return NextResponse.json({
      sucesso: true,
      data: aditivos,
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
      
      const { clienteId } = auth; 
      const { id: contratoId } = await context.params;
  
      const body = await req.json();
      const { tipo, valorAjuste, novaDataFim } = body;
  
      if (!tipo) {
        return NextResponse.json(
          { sucesso: false, erro: "Tipo do aditivo é obrigatório." },
          { status: 400 }
        );
      }
  
      const contrato = await prisma.contratoPNCP.findFirst({
        where: {
          id: contratoId,
          clienteId,
          ativo: true,
          excluidoEm: null,
        },
      });
  
      if (!contrato) {
        return NextResponse.json(
          { sucesso: false, erro: "Contrato não encontrado." },
          { status: 404 }
        );
      }
  
      const aditivo = await prisma.contratoAditivoPNCP.create({
        data: {
          clienteId,
          contratoId,
          tipo,
          valorAjuste: valorAjuste ?? null,
          novaDataFim: novaDataFim ? new Date(novaDataFim) : null,
        },
      });
  
      return NextResponse.json(
        { sucesso: true, data: aditivo },
        { status: 201 }
      );
    } catch (err: any) {
      return NextResponse.json(
        { sucesso: false, erro: err.message },
        { status: 500 }
      );
    }
  }
  
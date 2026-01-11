// src/app/api/admin/licitacoes/processos/[id]/route.ts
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
    const { id } = await context.params;


    const processo = await prisma.licitacaoProcesso.findFirst({
      where: {
        id: id,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      include: {
        fases: true,
        lotes: { include: { itens: true } },
        itens: true,
        documentos: true,
        contratos: true,
      },
    });

    if (!processo) {
      return NextResponse.json(
        { sucesso: false, erro: "Processo não encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, data: processo });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    const { id } = await context.params;

    if (!id) {
      return NextResponse.json(
        { sucesso: false, erro: "ID do processo não informado." },
        { status: 400 }
      );
    }

    const body = await req.json();

    const processo = await prisma.licitacaoProcesso.findFirst({
      where: {
        id,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
    });

    if (!processo) {
      return NextResponse.json(
        { sucesso: false, erro: "Processo não encontrado." },
        { status: 404 }
      );
    }

    const atualizado = await prisma.licitacaoProcesso.update({
      where: { id },
      data: {
        objeto: body.objeto,
        valorEstimado: body.valorEstimado,
        dataAbertura: body.dataAbertura
          ? new Date(body.dataAbertura)
          : undefined,
            status: body.status,
        dataPublicacaoLocal: body.dataPublicacaoLocal
          ? new Date(body.dataPublicacaoLocal)
          : undefined,
      },
    });
    

    return NextResponse.json({
      sucesso: true,
      data: atualizado,
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

  
  export async function DELETE(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) {
    try {
      const { id } = await context.params;

      const auth = await guard(req, {
        globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
      });
      if (auth instanceof NextResponse) return auth;
      
      const { clienteId } = auth; 
  
      const processo = await prisma.licitacaoProcesso.findFirst({
        where: {
          id: id,
          clienteId,
          ativo: true,
        },
      });
  
      if (!processo) {
        return NextResponse.json(
          { sucesso: false, erro: "Processo não encontrado" },
          { status: 404 }
        );
      }
  
      await prisma.licitacaoProcesso.update({
        where: { id: id },
        data: {
          ativo: false,
          excluidoEm: new Date(),
        },
      });
  
      return NextResponse.json({
        sucesso: true,
        message: "Processo removido com sucesso",
      });
    } catch (err: any) {
      return NextResponse.json(
        { sucesso: false, erro: err.message },
        { status: 500 }
      );
    }
  }
  
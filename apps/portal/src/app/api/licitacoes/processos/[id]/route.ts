// src/app/api/admin/licitacoes/processos/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;

    const processo = await prisma.licitacaoProcesso.findFirst({
      where: {
        id: params.id,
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
    { params }: { params: { id: string } }
  ) {
    try {
      const tenant = await requireTenantAdmin(req);
      if (tenant instanceof NextResponse) return tenant;
  
      const { clienteId } = tenant;
      const body = await req.json();
  
      const processo = await prisma.licitacaoProcesso.findFirst({
        where: {
          id: params.id,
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
  
      if (processo.status !== "RASCUNHO") {
        return NextResponse.json(
          {
            sucesso: false,
            erro: "Processo não pode ser editado após publicação",
          },
          { status: 422 }
        );
      }
  
      const atualizado = await prisma.licitacaoProcesso.update({
        where: { id: params.id },
        data: body,
      });
  
      return NextResponse.json({ sucesso: true, data: atualizado });
    } catch (err: any) {
      return NextResponse.json(
        { sucesso: false, erro: err.message },
        { status: 500 }
      );
    }
  }

  
  export async function DELETE(
    req: NextRequest,
    { params }: { params: { id: string } }
  ) {
    try {
      const tenant = await requireTenantAdmin(req);
      if (tenant instanceof NextResponse) return tenant;
  
      const { clienteId } = tenant;
  
      const processo = await prisma.licitacaoProcesso.findFirst({
        where: {
          id: params.id,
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
        where: { id: params.id },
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
  
// src/app/api/licitacoes/admin/atas/[id]/itens/route.ts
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
    const { id: ataId } = await context.params;

    const itens = await prisma.licitacaoAtaItem.findMany({
      where: {
        ataId,
        clienteId,
      },
      include: {
        item: true,
      },
    });

    return NextResponse.json({
      sucesso: true,
      data: itens,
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
      const { id: ataId } = await context.params;
  
      const body = await req.json();
      const { itemId, fornecedor, valor } = body;
  
      if (!itemId || !fornecedor || valor === undefined) {
        return NextResponse.json(
          { sucesso: false, erro: "Campos obrigatórios não informados." },
          { status: 400 }
        );
      }
  
      const ataItem = await prisma.licitacaoAtaItem.create({
        data: {
          clienteId,
          ataId,
          itemId,
          fornecedor,
          valor,
        },
      });
  
      return NextResponse.json(
        { sucesso: true, data: ataItem },
        { status: 201 }
      );
    } catch (err: any) {
      console.error(err);
      return NextResponse.json(
        { sucesso: false, erro: "Erro ao criar item da ata." },
        { status: 500 }
      );
    }
  }
  
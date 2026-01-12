// src/app/api/admin/fornecedores/[id]/route.ts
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

    const fornecedor = await prisma.fornecedor.findFirst({
      where: {
        id,
        clienteId,
        ativo: true,
      },
      include: {
        pessoa: true,
        contratos: true,
        propostas: true,
      },
    });

    if (!fornecedor) {
      return NextResponse.json(
        { sucesso: false, erro: "Fornecedor não encontrado." },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, data: fornecedor });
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
      const { ativo } = await req.json();
  
      if (ativo === undefined) {
        return NextResponse.json(
          { sucesso: false, erro: "Status não informado." },
          { status: 400 }
        );
      }
  
      const updated = await prisma.fornecedor.updateMany({
        where: { id, clienteId },
        data: {
          ativo,
          atualizadoEm: new Date(),
        },
      });
  
      if (!updated.count) {
        return NextResponse.json(
          { sucesso: false, erro: "Fornecedor não encontrado." },
          { status: 404 }
        );
      }
  
      return NextResponse.json({ sucesso: true });
    } catch (err: any) {
      return NextResponse.json(
        { sucesso: false, erro: err.message },
        { status: 500 }
      );
    }
  }
  
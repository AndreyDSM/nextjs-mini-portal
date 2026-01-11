// src/app/api/licitacoes/admin/processos/[id]/atas/route.ts
import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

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
    const { numeroAta, dataAssinatura, validadeAte } = body;

    if (!numeroAta || !dataAssinatura || !validadeAte) {
      return NextResponse.json(
        { sucesso: false, erro: "Campos obrigatórios não informados." },
        { status: 400 }
      );
    }

    const ata = await prisma.licitacaoAtaSRP.create({
      data: {
        clienteId,
        usuarioId,
        processoId,
        numeroAta,
        dataAssinatura: new Date(dataAssinatura),
        validadeAte: new Date(validadeAte),
      },
    });

    return NextResponse.json(
      { sucesso: true, data: ata },
      { status: 201 }
    );
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { sucesso: false, erro: "Erro ao criar ata SRP." },
      { status: 500 }
    );
  }
}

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
  
      const atas = await prisma.licitacaoAtaSRP.findMany({
        where: {
          processoId,
          clienteId,
        },
        orderBy: { criadoEm: "desc" },
      });
  
      return NextResponse.json({
        sucesso: true,
        data: atas,
      });
    } catch (err: any) {
      return NextResponse.json(
        { sucesso: false, erro: err.message },
        { status: 500 }
      );
    }
  }
  
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function PATCH(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) {
    try {
      const tenant = await requireTenantAdmin(req);
      if (tenant instanceof NextResponse) return tenant;
  
      const { id } = await context.params;
      const body = await req.json();
  
      const { motivo } = body;
  
      if (!motivo) {
        return NextResponse.json(
          { sucesso: false, erro: "Motivo da inabilitação é obrigatório." },
          { status: 400 }
        );
      }
  
      const participante = await prisma.licitacaoParticipante.update({
        where: { id },
        data: {
          habilitado: false,
          motivoInabilitacao: motivo,
        },
      });
  
      return NextResponse.json({
        sucesso: true,
        data: participante,
      });
    } catch (err: any) {
      return NextResponse.json(
        { sucesso: false, erro: err.message },
        { status: 500 }
      );
    }
  }
  
import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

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
  
      const processo = await prisma.licitacaoProcesso.findFirst({
        where: {
          id,
          clienteId,
          excluidoEm: { not: null },
        },
      });
  
      if (!processo) {
        return NextResponse.json(
          { sucesso: false, erro: "Processo não encontrado ou já ativo." },
          { status: 404 }
        );
      }
  
      const restaurado = await prisma.licitacaoProcesso.update({
        where: { id },
        data: {
          ativo: true,
          excluidoEm: null,
        },
      });
  
      return NextResponse.json({ sucesso: true, data: restaurado });
    } catch (err: any) {
      return NextResponse.json(
        { sucesso: false, erro: err.message },
        { status: 500 }
      );
    }
  }
  
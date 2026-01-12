// DELETE /api/licitacoes/admin/documentos/[id]
import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

export async function DELETE(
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

    const documento = await prisma.licitacaoDocumento.findFirst({
      where: {
        id,
        clienteId,
        ativo: true,
      },
    });

    if (!documento) {
      return NextResponse.json(
        { sucesso: false, erro: "Documento não encontrado." },
        { status: 404 }
      );
    }

    await prisma.licitacaoDocumento.update({
      where: { id },
      data: {
        ativo: false,
        excluidoEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

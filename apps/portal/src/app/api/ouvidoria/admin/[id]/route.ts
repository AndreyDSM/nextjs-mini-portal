import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

export async function GET(req: NextRequest, { params }: any) {

  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId } = auth; 

  const manifestacao = await prisma.manifestacao.findFirst({
    where: {
      id: params.id,
      clienteId: clienteId,
    },
    include: { respostas: true },
  });

  if (!manifestacao) {
    return NextResponse.json(
      { sucesso: false, erro: "MANIFESTACAO_NAO_ENCONTRADA" },
      { status: 404 }
    );
  }

  return NextResponse.json({ sucesso: true, manifestacao });
}

import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schema = z.object({
  telefone: z.string().min(8),
  tipo: z.string().optional(),
});

export async function GET(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { id } = await context.params;

    const telefones = await prisma.organizacionalTelefone.findMany({
      where: {
        orgaoId: id,
        ativo: true,
        excluidoEm: null,
      },
      orderBy: { criadoEm: "desc" },
    });

    return NextResponse.json({ sucesso: true, telefones });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {

    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 
    const { id } = await context.params;

    const data = schema.parse(await req.json());

    const telefone = await prisma.organizacionalTelefone.create({
      data: {
        clienteId,
        usuarioId,
        orgaoId: id,
        ...data,
      },
    });

    return NextResponse.json({ sucesso: true, telefone });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

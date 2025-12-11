import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";
import { OrganizacionalTipo } from "@brportais/prisma";


const schemaUpdate = z.object({
  nome: z.string().optional(),
  sigla: z.string().optional(),
  descricao: z.string().optional(),
  competencias: z.string().optional(),
  baseLegal: z.string().optional(),
  tipo: z.nativeEnum(OrganizacionalTipo).optional(),
  orgaoPaiId: z.string().nullable().optional(),
});

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const { id } = await context.params;

    const orgao = await prisma.organizacionalOrgao.findFirst({
      where: {
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      include: {
        gestorAtual: true,
        subOrgaos: true,
        enderecos: true,
        telefones: true,
        gestores: true,
      },
    });

    if (!orgao) {
      return NextResponse.json(
        { sucesso: false, erro: "ORGAO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, orgao });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

export async function PUT(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) {
    try {
      const admin = await requireAdmin();
      if (admin instanceof NextResponse) return admin;
  
      const usuarioId = admin.usuarioId;
      const tenant = await resolveTenant(req);
      if (tenant instanceof NextResponse) return tenant;
  
      const { id } = await context.params;
  
      const { clienteId } = tenant;
      const body = await req.json();
      const data = schemaUpdate.parse(body);
  
      const orgao = await prisma.organizacionalOrgao.update({
        where: { id },
        data: {
          usuarioId,
  
          nome: data.nome,
          sigla: data.sigla,
          descricao: data.descricao,
          competencias: data.competencias,
          baseLegal: data.baseLegal,
          orgaoPaiId: data.orgaoPaiId ?? undefined,
  
          tipo: data.tipo ? { set: data.tipo } : undefined,
        },
      });
  
      return NextResponse.json({ sucesso: true, orgao });
    } catch (err: any) {
      return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
    }
  }
  

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { id } = await context.params;

    await prisma.organizacionalOrgao.update({
      where: { id },
      data: {
        ativo: false,
        excluidoEm: new Date(),
      }
    })

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

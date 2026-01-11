import { NextRequest, NextResponse } from "next/server";
import { prisma, OrganizacionalTipo } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schemaUpdate = z.object({
  nome: z.string().optional(),
  sigla: z.string().optional(),
  descricao: z.string().optional(),
  competencias: z.string().optional(),
  baseLegal: z.string().optional(),
  tipo: z.nativeEnum(OrganizacionalTipo).optional(),
  orgaoPaiId: z.string().uuid().nullable().optional(),

  enderecos: z.array(
    z.object({
      logradouro: z.string().min(3),
      numero: z.string().optional(),
      complemento: z.string().optional(),
      bairro: z.string().min(2),
      cidade: z.string().min(2),
      estado: z.string().min(2),
      cep: z.string().optional(),
      referencia: z.string().optional(),
    })
  ).optional(),

  telefones: z.array(
    z.object({
      telefone: z.string().min(10),
      tipo: z.string().optional(),
    })
  ).optional(),
});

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

    const orgao = await prisma.orgao.findFirst({
      where: {
        id,
        clienteId: clienteId,
        ativo: true,
        excluidoEm: null,
      },
      include: {
        gestorAtual: true,
        subOrgaos: true,
        gestores: true,
        telefones: true,
      },
    });

    if (!orgao) {
      return NextResponse.json(
        { sucesso: false, erro: "ORGAO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    const enderecos = await prisma.endereco.findMany({
      where: {
        entidadeTipo: "ORGAO",
        entidadeId: orgao.id,
        ativo: true,
        excluidoEm: null,
      },
    });

    return NextResponse.json({
      sucesso: true,
      orgao: {
        ...orgao,
        enderecos,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}


export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await guard(req, {
    globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
  });
  if (auth instanceof NextResponse) return auth;
  
  const { clienteId, usuarioId } = auth; 

  const { id } = await context.params;
  const body = schemaUpdate.parse(await req.json());

  await prisma.$transaction(async (tx) => {
    if (body.telefones?.length) {
      await tx.organizacionalTelefone.deleteMany({
        where: {
          orgaoId: id,
          clienteId,
        },
      });

      await tx.organizacionalTelefone.createMany({
        data: body.telefones.map((t) => ({
          clienteId,
          usuarioId: usuarioId ?? null,
          orgaoId: id,
          telefone: t.telefone,
          tipo: t.tipo ?? null,
        })),
      });
    }
  });

  return NextResponse.json({ sucesso: true });
}



export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { id } = await context.params;

    await prisma.$transaction(async (tx) => {
      await tx.endereco.updateMany({
        where: {
          entidadeTipo: "ORGAO",
          entidadeId: id,
        },
        data: {
          ativo: false,
          excluidoEm: new Date(),
        },
      });

      await tx.organizacionalTelefone.deleteMany({
        where: { orgaoId: id },
      });

      await tx.orgao.update({
        where: { id },
        data: {
          ativo: false,
          excluidoEm: new Date(),
        },
      });
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

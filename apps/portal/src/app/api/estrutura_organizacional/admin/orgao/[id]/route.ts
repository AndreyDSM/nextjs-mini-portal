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
  enderecos: z.array(
    z.object({
      id: z.string().uuid().optional(),
      logradouro: z.string().min(3, "Logradouro é obrigatório"),
      numero: z.string().optional(),
      complemento: z.string().optional(),
      bairro: z.string().min(3, "Bairro é obrigatório"),
      cidade: z.string().min(3, "Cidade é obrigatória"),
      estado: z.string().min(2, "Estado é obrigatório"),
      cep: z.string().optional(),
      referencia: z.string().optional(),
    })
  ).optional(),
  telefones: z.array(
    z.object({
      id: z.string().uuid().optional(),
      telefone: z.string().min(10, "Telefone é obrigatório"),
      tipo: z.string().optional(),
    })
  ).optional(),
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

    // Inicia a transação para garantir atomicidade
    const result = await prisma.$transaction(async (tx) => {
      // 1. Atualizar o órgão
      const orgao = await tx.organizacionalOrgao.update({
        where: { id },
        data: {
          usuarioId,
          nome: data.nome ?? undefined,
          sigla: data.sigla ?? undefined,
          descricao: data.descricao ?? undefined,
          competencias: data.competencias ?? undefined,
          baseLegal: data.baseLegal ?? undefined,
          tipo: data.tipo ? { set: data.tipo } : undefined,
          orgaoPaiId: data.orgaoPaiId ?? undefined,
        },
      });

      const enderecosAtuais = data.enderecos ?? [];
      if (enderecosAtuais.length > 0) {
        await tx.organizacionalEndereco.deleteMany({
          where: { orgaoId: id },
        });

        await tx.organizacionalEndereco.createMany({
          data: enderecosAtuais.map((end) => ({
            clienteId,
            usuarioId,
            orgaoId: orgao.id,
            logradouro: end.logradouro,
            numero: end.numero,
            complemento: end.complemento,
            bairro: end.bairro,
            cidade: end.cidade,
            estado: end.estado,
            cep: end.cep,
            referencia: end.referencia,
          })),
        });
      }

      // 3. Excluir telefones removidos (se existirem) antes de adicionar os novos
      const telefonesAtuais = data.telefones ?? [];
      if (telefonesAtuais.length > 0) {
        await tx.organizacionalTelefone.deleteMany({
          where: { orgaoId: id },
        });

        await tx.organizacionalTelefone.createMany({
          data: telefonesAtuais.map((tel) => ({
            clienteId,
            usuarioId,
            orgaoId: orgao.id,
            telefone: tel.telefone,
            tipo: tel.tipo,
          })),
        });
      }

      return orgao;
    });

    return NextResponse.json({ sucesso: true, orgao: result });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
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

    const { clienteId } = tenant;
    const { id: orgaoId } = await context.params;

    const orgao = await prisma.organizacionalOrgao.findFirst({
      where: {
        id: orgaoId,
        clienteId,
        excluidoEm: null,
      },
      select: {
        id: true,
        gestorAtualId: true,
      },
    });

    if (!orgao) {
      return NextResponse.json(
        { sucesso: false, erro: "Órgão não encontrado" },
        { status: 404 }
      );
    }

    await prisma.$transaction(async (tx) => {

      // 1️⃣ SE TIVER GESTOR ATUAL → DESVINCULAR
      if (orgao.gestorAtualId) {
        await tx.organizacionalOrgaoGestor.updateMany({
          where: {
            orgaoId,
            gestorId: orgao.gestorAtualId,
            clienteId,
            ativo: true,
          },
          data: {
            ativo: false,
          },
        });

        await tx.organizacionalOrgao.update({
          where: { id: orgaoId },
          data: {
            gestorAtualId: null,
          },
        });
      }

      // 2️⃣ EXCLUIR ENDEREÇOS
      await tx.organizacionalEndereco.deleteMany({
        where: { orgaoId },
      });

      // 3️⃣ EXCLUIR TELEFONES
      await tx.organizacionalTelefone.deleteMany({
        where: { orgaoId },
      });

      // 4️⃣ SOFT DELETE DO ÓRGÃO
      await tx.organizacionalOrgao.update({
        where: { id: orgaoId },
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

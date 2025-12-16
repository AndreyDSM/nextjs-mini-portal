import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schema = z.object({
  gestorId: z.string().uuid(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const usuarioId = admin.usuarioId;
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { id: orgaoId } = await context.params;
    const { gestorId } = schema.parse(await req.json());

    // 🔎 Verifica vínculo do gestor com o órgão
    const vinculo = await prisma.organizacionalOrgaoGestor.findFirst({
      where: {
        orgaoId,
        gestorId,
        clienteId: tenant.clienteId,
      },
    });

    // ⚠️ Já está vinculado e ativo
    if (vinculo && vinculo.ativo) {
      return NextResponse.json({
        sucesso: false,
        codigo: "GESTOR_JA_VINCULADO",
        mensagem: "Este gestor já está vinculado a este órgão.",
      });
    }

    // ⚠️ Verifica se o gestor já é gestor atual de outro órgão
    const orgaoAtual = await prisma.organizacionalOrgao.findFirst({
      where: {
        gestorAtualId: gestorId,
        ativo: true,
        excluidoEm: null,
      },
    });

    if (orgaoAtual && orgaoAtual.id !== orgaoId) {
      return NextResponse.json({
        sucesso: false,
        codigo: "GESTOR_EM_OUTRO_ORGAO",
        mensagem: `Este gestor já é gestor atual do órgão "${orgaoAtual.nome}".`,
      });
    }

    // 🔁 Atualiza gestor atual do órgão
    await prisma.organizacionalOrgao.update({
      where: { id: orgaoId },
      data: {
        gestorAtualId: gestorId,
        usuarioId,
      },
    });

    // 🔄 Reativa vínculo existente
    if (vinculo && !vinculo.ativo) {
      await prisma.organizacionalOrgaoGestor.update({
        where: { id: vinculo.id },
        data: {
          ativo: true,
          usuarioId,
        },
      });

      return NextResponse.json({
        sucesso: true,
        mensagem: "Gestor reativado e definido como responsável do órgão.",
      });
    }

    // 🆕 Cria novo vínculo
    await prisma.organizacionalOrgaoGestor.create({
      data: {
        orgaoId,
        gestorId,
        clienteId: tenant.clienteId,
        usuarioId,
        ativo: true,
      },
    });

    return NextResponse.json({
      sucesso: true,
      mensagem: "Gestor vinculado com sucesso ao órgão.",
    });
  } catch (err: any) {
    console.error(err);

    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { id: orgaoId } = await context.params;

    const { searchParams } = new URL(req.url);

    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 5);

    const skip = (page - 1) * limit;

    // 🔢 Total de registros
    const total = await prisma.organizacionalOrgaoGestor.count({
      where: {
        orgaoId,
        clienteId: tenant.clienteId,
        ativo: true,
      },
    });

    // 📄 Página atual
    const gestores = await prisma.organizacionalOrgaoGestor.findMany({
      where: {
        orgaoId,
        clienteId: tenant.clienteId,
        ativo: true,
      },
      include: {
        gestor: true,
      },
      orderBy: {
        criadoEm: "asc",
      },
      skip,
      take: limit,
    });

    return NextResponse.json({
      sucesso: true,
      data: gestores.map((g) => g.gestor),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schema = z.object({
  gestorId: z.string().uuid(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 

    const { id: orgaoId } = await context.params;
    const { gestorId } = schema.parse(await req.json());

    // 🔎 Verifica vínculo do gestor com o órgão
    const vinculo = await prisma.organizacionalOrgaoGestor.findFirst({
      where: {
        orgaoId,
        gestorId,
        clienteId: clienteId,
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
    const orgaoAtual = await prisma.orgao.findFirst({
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
    await prisma.orgao.update({
      where: { id: orgaoId },
      data: {
        gestorAtualId: gestorId,
        usuarioId: usuarioId,
      },
    });

    // 🔄 Reativa vínculo existente
    if (vinculo && !vinculo.ativo) {
      await prisma.organizacionalOrgaoGestor.update({
        where: { id: vinculo.id },
        data: {
          ativo: true,
          usuarioId: usuarioId,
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
        clienteId: clienteId,
        usuarioId: usuarioId,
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
 
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    const { id: orgaoId } = await context.params;

    const { searchParams } = new URL(req.url);

    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 5);

    const skip = (page - 1) * limit;

    // 🔢 Total de registros
    const total = await prisma.organizacionalOrgaoGestor.count({
      where: {
        orgaoId,
        clienteId: clienteId,
        ativo: true,
      },
    });

    // 📄 Página atual
    const gestores = await prisma.organizacionalOrgaoGestor.findMany({
      where: {
        orgaoId,
        clienteId: clienteId,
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

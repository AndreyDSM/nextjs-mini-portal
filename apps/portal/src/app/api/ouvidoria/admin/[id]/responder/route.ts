import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {prisma,  StatusManifestacao } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schema = z.object({
  texto: z.string().min(3),
  anexoUrl: z.string().url().optional(),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId, perfil} = auth;     


    const { id } = await context.params;

    // 🔹 GARANTE QUE A MANIFESTAÇÃO É DO TENANT
    const manifestacao = await prisma.manifestacao.findFirst({
      where: {
        id,
        clienteId,
      },
      select: { id: true },
    });

    if (!manifestacao) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "MANIFESTACAO_NAO_ENCONTRADA_OU_FORA_DO_TENANT",
        },
        { status: 404 }
      );
    }

    const data = schema.parse(await req.json());

    const resposta = await prisma.respostaOuvidoria.create({
      data: {
        manifestacaoId: id,
        texto: data.texto,
        anexoUrl: data.anexoUrl ?? null,
        autorId: usuarioId,
        autorPerfil: perfil,
      },
    });

    await prisma.manifestacao.update({
      where: { id },
      data: { status: StatusManifestacao.RESPONDIDO },
    });

    return NextResponse.json({ sucesso: true, resposta });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

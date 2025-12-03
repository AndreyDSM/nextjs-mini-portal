import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma, { StatusManifestacao } from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

const schema = z.object({
  texto: z.string().min(3),
  anexoUrl: z.string().url().optional(),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    // 🔹 VALIDA ADMIN
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    // 🔹 VALIDA TENANT (obrigatório x-cliente-id)
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    // 🔹 OBRIGATÓRIO -> garantir que essa manifestação pertence ao tenant atual
    const { id } = await context.params;

    const manifestacao = await prisma.manifestacao.findFirst({
      where: { id, clienteId },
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

    // 🔹 CRIA RESPOSTA
    const resposta = await prisma.respostaOuvidoria.create({
      data: {
        manifestacaoId: id,
        texto: data.texto,
        anexoUrl: data.anexoUrl ?? null,
        autorId: admin.usuarioId,
        autorPerfil: admin.perfil,
        autorNome: admin.nome,
      },
    });

    // 🔹 ATUALIZA STATUS DA MANIFESTAÇÃO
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

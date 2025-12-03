import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schema = z.object({
  dias: z.number().min(1),
  justificativa: z.string().min(3),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    // 🔹 VALIDA ADMIN
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    // 🔹 VALIDAR TENANT (x-cliente-id é obrigatório)
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    // 🔹 OBRIGATÓRIO: desestruturar params com await (Next.js 15/16)
    const { id } = await context.params;

    // 🔹 VERIFICAR SE A MANIFESTAÇÃO EXISTE E PERTENCE AO TENANT
    const registro = await prisma.manifestacao.findFirst({
      where: { id, clienteId },
      select: { id: true },
    });

    if (!registro) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "MANIFESTACAO_NAO_ENCONTRADA_OU_FORA_DO_TENANT",
        },
        { status: 404 }
      );
    }

    // 🔹 VALIDAR PAYLOAD
    const data = schema.parse(await req.json());

    // 🔹 CALCULAR NOVA DATA DE PRAZO DE RESPOSTA
    const prazoResposta = new Date(Date.now() + data.dias * 24 * 60 * 60 * 1000);

    // 🔹 ATUALIZAR A MANIFESTAÇÃO
    const manifestacao = await prisma.manifestacao.update({
      where: { id },
      data: {
        prorrogado: true,
        justificativaProrrogacao: data.justificativa,
        prazoResposta,
      },
    });

    return NextResponse.json({ sucesso: true, manifestacao });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

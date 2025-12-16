import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import prisma from "@brportais/prisma";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";
import { pt } from "zod/locales";

z.config(pt());

const EmpenhoSchema = z.object({
  empenhoId: z.uuidv4("Id do empenho inválido."),
  numero: z.string().optional(),
  ano: z.number().int("O ano deve ser um número.").optional(),
  descricao: z.string().optional(),
  valorEmpenhado: z.coerce.number("Digite um número válido para o valor do empenho.").optional(),
  dataEmpenho: z.coerce.date("Formato de data inválido.").optional(),
  credorId: z.uuid("Id do credor inválido.").optional(),
});

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ empenhoId: string }> }
) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const body = await req.json();
    const { empenhoId } = await params;
    const inputs = EmpenhoSchema.safeParse({ empenhoId, ...body });

    if (!inputs.success) {
      return NextResponse.json(
        { sucesso: false, mensagem: inputs.error.issues[0].message },
        { status: 400 }
      );
    }

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const user = await getUserFromRequest();
    const usuarioId = user?.usuarioId;

    if (!usuarioId) {
      return NextResponse.json(
        { sucesso: false, erro: "Não foi possível identificar o usuário." },
        { status: 500 }
      );
    }

    await prisma.empenho.update({
      where: {
        id: inputs.data.empenhoId,
        usuarioId: usuarioId,
        clienteId: clienteId,
        excluidoEm: null,
      },
      data: {
        ...(inputs.data.numero && { numero: inputs.data.numero }),
        ...(inputs.data?.ano && { ano: inputs.data.ano }),
        ...(inputs.data?.descricao && { descricao: inputs.data.descricao }),
        ...(inputs.data?.valorEmpenhado && { valorEmpenhado: inputs.data.valorEmpenhado }),
        ...(inputs.data?.dataEmpenho && { dataEmpenho: inputs.data.dataEmpenho }),
        ...(inputs.data?.credorId && { credorId: inputs.data.credorId }),
        atualizadoEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true, mensagem: "Empenho atualizado." });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ empenhoId: string }> }
) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const EmpenhoIdSchema = EmpenhoSchema.pick({
      empenhoId: true,
    });

    const { empenhoId } = await params;
    const inputs = EmpenhoIdSchema.safeParse({ empenhoId });

    if (!inputs.success) {
      return NextResponse.json(
        { sucesso: false, mensagem: inputs.error.issues[0].message },
        { status: 400 }
      );
    }

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const user = await getUserFromRequest();
    const usuarioId = user?.usuarioId;

    if (!usuarioId) {
      return NextResponse.json(
        { sucesso: false, erro: "Não foi possível identificar o usuário." },
        { status: 500 }
      );
    }

    await prisma.empenho.update({
      where: {
        id: inputs.data.empenhoId,
        usuarioId: usuarioId,
        clienteId: clienteId,
      },
      data: {
        excluidoEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true, mensagem: "Empenho excluído." });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

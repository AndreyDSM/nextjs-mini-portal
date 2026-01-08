import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import prisma from "@brportais/prisma";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

const LiquidacaoSchema = z.object({
  liquidacaoId: z.uuidv4("Id da liquidação inválido."),
  credorId: z.uuidv4("Id do credor inválido."),
  empenhoId: z.uuidv4("Id do empenho deve ser um UUID válido"),
  dataLiquidacao: z.coerce.date("Data da liquidação deve ser uma data válida"),
  valorLiquidado: z
    .number("O valor da liquidado é obrigatório")
    .positive("O valor liquidado deve ser maior que zero"),
  descricao: z.string().optional(),
});

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ liquidacaoId: string }> }
) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const body = await req.json();

    const { liquidacaoId } = await params;
    const dataParsed = LiquidacaoSchema.safeParse({ liquidacaoId, ...body });

    if (!dataParsed.success) {
      return NextResponse.json(
        { sucesso: false, mensagem: dataParsed.error.issues[0].message },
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

    await prisma.liquidacao.update({
      where: {
        id: dataParsed.data.liquidacaoId,
        usuarioId: usuarioId,
        clienteId: clienteId,
      },
      data: {
        empenhoId: dataParsed.data.empenhoId,
        descricao: dataParsed.data.descricao,
        credorId: dataParsed.data.credorId,
        dataLiquidacao: dataParsed.data.dataLiquidacao,
        valorLiquidado: dataParsed.data.valorLiquidado,
      },
    });

    return NextResponse.json({ sucesso: true, erro: "Liquidação atualizada." });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ liquidacaoId: string }> }
) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const LiquidacaoIdSchema = LiquidacaoSchema.pick({
      liquidacaoId: true,
    });

    const { liquidacaoId } = await params;
    const dataParsed = LiquidacaoIdSchema.safeParse({ liquidacaoId });

    if (!dataParsed.success) {
      return NextResponse.json(
        { sucesso: false, mensagem: dataParsed.error.issues[0].message },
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

    await prisma.liquidacao.update({
      where: {
        id: dataParsed.data.liquidacaoId,
        usuarioId: usuarioId,
        clienteId: clienteId,
      },
      data: {
        excluidoEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true, erro: "Liquidação excluída." });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

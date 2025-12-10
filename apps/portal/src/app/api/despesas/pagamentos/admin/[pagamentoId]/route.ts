import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { requireAdmin } from "@/src/core/auth/permissions";
import { pt } from "zod/locales";
import z from "zod";

z.config(pt());

const schema = z.object({
  despesaId: z.uuidv4("Id da despesa inválido."),
  valorPago: z.number("Valor pago deve ser número"),
});

const PagamentoSchemaPut = z.object({
  pagamentoId: z.uuid("Id do pagamento inválido."),
  dataPagamento: z.coerce.date("Data de pagamento inválida.").optional(),
  valorPago: z.number("O valor pago deve ser um número.").optional(),
  tipoPagamento: z.string().optional(),
  fonteRecurso: z.string().nullable().optional(),
});

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ despesaId: string }> }
) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const body = await req.json();

    const { despesaId } = await params;
    const dataParsed = schema.safeParse({ despesaId, ...body });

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

    await prisma.$transaction([
      prisma.despesa.update({
        where: {
          id: dataParsed.data.despesaId,
          usuarioId: usuarioId,
          clienteId: clienteId,
        },
        data: {
          valorPago: dataParsed.data.valorPago,
        },
      }),
    ]);

    return NextResponse.json({ sucesso: true, erro: "Pagamento realizado." });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json(
      { sucesso: false, erro: msgError },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ pagamentoId: string }> }
) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const body = await req.json();
    const { pagamentoId } = await params;    
    const inputs = await PagamentoSchemaPut.safeParseAsync({ pagamentoId, ...body });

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

    await prisma.pagamento.update({
      where: {
        id: inputs.data.pagamentoId,
        usuarioId: usuarioId,
        clienteId: clienteId,
        excluidoEm: null
      },
      data: {
        ...(inputs.data.dataPagamento && { dataPagamento: inputs.data.dataPagamento }),
        ...( inputs.data?.valorPago && { valorPago: inputs.data.valorPago } ),
        ...( inputs.data?.tipoPagamento && { tipoPagamento: inputs.data.tipoPagamento } ),
        ...( inputs.data?.fonteRecurso && { fonteRecurso: inputs.data.fonteRecurso } ),
        atualizadoEm: new Date()
      },
    });

    return NextResponse.json({ sucesso: true, mensagem: "Pagamento atualizado." });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json(
      { sucesso: false, erro: msgError },
      { status: 500 }
    );
  }
}

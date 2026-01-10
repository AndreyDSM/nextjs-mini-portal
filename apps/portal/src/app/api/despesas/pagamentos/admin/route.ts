import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { getUserFromRequest } from "@/core/auth/getUserFromRequest";
import { z } from "zod";

const schema = z.object({
  liquidacaoId: z.string().uuid(),
  dataPagamento: z.coerce.date(),
  valorPago: z.coerce.number().positive(),
  tipoPagamento: z.string().min(3),
  fonteRecurso: z.string().nullable().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const body = schema.parse(await req.json());

    const user = await getUserFromRequest();
    if (!user?.usuarioId) {
      return NextResponse.json(
        { sucesso: false, erro: "USUARIO_NAO_IDENTIFICADO" },
        { status: 401 }
      );
    }

    const liquidacao = await prisma.liquidacao.findFirst({
      where: {
        id: body.liquidacaoId,
        clienteId,
        excluidoEm: null,
      },
    });

    if (!liquidacao) {
      return NextResponse.json(
        { sucesso: false, erro: "LIQUIDACAO_NAO_ENCONTRADA" },
        { status: 404 }
      );
    }

    if (body.valorPago > Number(liquidacao.valorLiquidado)) {
      return NextResponse.json(
        { sucesso: false, erro: "VALOR_SUPERIOR_A_LIQUIDACAO" },
        { status: 400 }
      );
    }

    const pagamento = await prisma.pagamento.create({
      data: {
        clienteId,
        usuarioId: user.usuarioId,
        liquidacaoId: liquidacao.id,
        empenhoId: liquidacao.empenhoId,
        credorId: liquidacao.credorId,
        dataPagamento: body.dataPagamento,
        valorPago: body.valorPago,
        tipoPagamento: body.tipoPagamento,
        fonteRecurso: body.fonteRecurso,
      },
    });

    return NextResponse.json(
      { sucesso: true, data: pagamento },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 400 }
    );
  }
}

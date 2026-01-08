import { NextRequest, NextResponse } from "next/server";
import { prisma, AlmoxarifadoStatusRequisicao } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";

const schema = z.object({
  motivo: z.string().min(5),
});

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId, usuarioId } = tenant;
    const { id } = await context.params;

    const { motivo } = schema.parse(await req.json());

    const result = await prisma.almoxarifadoRequisicao.updateMany({
      where: {
        id,
        clienteId,
        status: {
          in: [
            AlmoxarifadoStatusRequisicao.PENDENTE,
            AlmoxarifadoStatusRequisicao.APROVADA,
          ],
        },
      },
      data: {
        status: AlmoxarifadoStatusRequisicao.CANCELADA,
        motivoCancelamento: motivo,
      },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "REQUISICAO_INVALIDA" },
        { status: 400 }
      );
    }

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 400 }
    );
  }
}

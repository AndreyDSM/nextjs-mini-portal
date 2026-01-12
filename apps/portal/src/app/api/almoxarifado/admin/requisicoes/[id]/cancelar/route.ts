import { NextRequest, NextResponse } from "next/server";
import { prisma, AlmoxarifadoStatusRequisicao } from "@brportais/prisma";
import { z } from "zod";
import { GLOBAL_ROLES, MODULE_PERMISSIONS } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const schema = z.object({
  motivo: z.string().min(5),
});

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_E_USUARIO,
      modulo: "ALMOXARIFADO",
      moduloPerfis: MODULE_PERMISSIONS.ALMOXARIFADO.APROVAR,
    });

    if (auth instanceof NextResponse) return auth;

    const { clienteId } = auth;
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

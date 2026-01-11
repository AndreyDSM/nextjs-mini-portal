import { NextRequest, NextResponse } from "next/server";
import { prisma, AlmoxarifadoStatusRequisicao } from "@brportais/prisma";
import { GLOBAL_ROLES, MODULE_PERMISSIONS } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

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

    const { clienteId, usuarioId } = auth;
    const { id } = await context.params;

    const result = await prisma.almoxarifadoRequisicao.updateMany({
      where: {
        id,
        clienteId,
        status: AlmoxarifadoStatusRequisicao.PENDENTE,
      },
      data: {
        status: AlmoxarifadoStatusRequisicao.APROVADA,
        aprovadoPorId: usuarioId,
        aprovadoEm: new Date(),
      },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "REQUISICAO_NAO_PENDENTE_OU_INEXISTENTE" },
        { status: 400 }
      );
    }

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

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
      moduloPerfis: MODULE_PERMISSIONS.ALMOXARIFADO.CONSULTAR,
    });

    if (auth instanceof NextResponse) return auth;

    const { clienteId, usuarioId, perfil } = auth;
    const { id } = await context.params;
    const { motivo } = schema.parse(await req.json());

    /**
     * 🔎 Buscar requisição
     */
    const requisicao = await prisma.almoxarifadoRequisicao.findFirst({
      where: {
        id,
        clienteId,
      },
      select: {
        id: true,
        status: true,
        usuarioId: true,
      },
    });

    if (!requisicao) {
      return NextResponse.json(
        { sucesso: false, erro: "REQUISICAO_NAO_ENCONTRADA" },
        { status: 404 }
      );
    }

    /**
     * 🔐 Regras por perfil
     */
    if (perfil === "USUARIO") {
      // 🔒 Só pode cancelar a própria requisição
      if (requisicao.usuarioId !== usuarioId) {
        return NextResponse.json(
          { sucesso: false, erro: "SEM_PERMISSAO" },
          { status: 403 }
        );
      }

      // 🔒 Só pode cancelar se estiver PENDENTE
      if (requisicao.status !== AlmoxarifadoStatusRequisicao.PENDENTE) {
        return NextResponse.json(
          {
            sucesso: false,
            erro: "REQUISICAO_NAO_PODE_SER_CANCELADA",
          },
          { status: 400 }
        );
      }
    }

    /**
     * 🔒 GESTOR / ADMIN
     * Pode cancelar PENDENTE ou APROVADA
     */
    if (
      perfil === "ADMIN" ||
      perfil === "SUPERADMIN"
    ) {
      if (
        requisicao.status === AlmoxarifadoStatusRequisicao.ATENDIDA
      ) {
        return NextResponse.json(
          {
            sucesso: false,
            erro: "REQUISICAO_ATENDIDA_NAO_PODE_SER_CANCELADA",
          },
          { status: 400 }
        );
      }
    }

    /**
     * ✅ Cancelar
     */
    await prisma.almoxarifadoRequisicao.update({
      where: { id },
      data: {
        status: AlmoxarifadoStatusRequisicao.CANCELADA,
        motivoCancelamento: motivo,
        canceladoEm: new Date(),
        canceladoPorId: usuarioId,
      },
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 400 }
    );
  }
}

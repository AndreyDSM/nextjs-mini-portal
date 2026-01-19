import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { usuarioModuloSchema } from "@/core/usuarios/usuarioModuloSchema";
import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";

/**
 * POST /api/usuarios/:id/modulos
 * Associa módulos + perfis a um usuário
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    /**
     * 🔐 Apenas ADMIN ou SUPERADMIN
     */
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;

    const { clienteId } = auth;
    const { id: usuarioId } = await params;

    /**
     * 📦 Validar body
     */
    const body = usuarioModuloSchema.parse(await req.json());

    /**
     * 👤 Verifica usuário
     */
    const usuario = await prisma.usuario.findUnique({
      where: { id: usuarioId },
      select: {
        id: true,
        clienteId: true,
        perfil: true,
      },
    });

    if (!usuario) {
      return NextResponse.json(
        { sucesso: false, erro: "USUARIO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    /**
     * 🔒 Admin só gerencia usuários do seu tenant
     */
    if (
      auth.perfil !== "SUPERADMIN" &&
      usuario.clienteId !== clienteId
    ) {
      return NextResponse.json(
        { sucesso: false, erro: "ACESSO_NEGADO_USUARIO_OUTRO_TENANT" },
        { status: 403 }
      );
    }

    /**
     * 🚫 SUPERADMIN não recebe módulos
     */
    if (usuario.perfil === "SUPERADMIN") {
      return NextResponse.json(
        { sucesso: false, erro: "SUPERADMIN_NAO_POSSUI_MODULOS" },
        { status: 400 }
      );
    }

    /**
     * 🔄 Remove permissões antigas
     */
    await prisma.usuarioModuloPerfil.deleteMany({
      where: { usuarioId },
    });

    /**
     * 🔗 Resolver módulos e perfis
     */
    const relacionamentos = [];

    for (const m of body.modulos) {
      // 1️⃣ Módulo
      const modulo = await prisma.modulo.findUnique({
        where: { codigo: m.moduloCodigo },
      });

      if (!modulo) {
        return NextResponse.json(
          { sucesso: false, erro: `MODULO_INVALIDO_${m.moduloCodigo}` },
          { status: 400 }
        );
      }

      // 2️⃣ Cliente possui o módulo?
      const clienteModulo = await prisma.clienteModulo.findFirst({
        where: {
          clienteId: usuario.clienteId!,
          moduloId: modulo.id,
        },
      });

      if (!clienteModulo) {
        return NextResponse.json(
          {
            sucesso: false,
            erro: `MODULO_${m.moduloCodigo}_NAO_HABILITADO_PARA_CLIENTE`,
          },
          { status: 400 }
        );
      }

      // 3️⃣ Perfil do módulo
      const perfilModulo = await prisma.moduloPerfil.findFirst({
        where: {
          moduloId: modulo.id,
          codigo: m.perfilCodigo,
        },
      });

      if (!perfilModulo) {
        return NextResponse.json(
          {
            sucesso: false,
            erro: `PERFIL_${m.perfilCodigo}_INVALIDO_NO_MODULO_${m.moduloCodigo}`,
          },
          { status: 400 }
        );
      }

      relacionamentos.push({
        usuarioId,
        moduloId: modulo.id,
        perfilId: perfilModulo.id,
      });
    }

    /**
     * 💾 Criar novas permissões
     */
    await prisma.usuarioModuloPerfil.createMany({
      data: relacionamentos,
    });

    return NextResponse.json({
      sucesso: true,
      mensagem: "Permissões atualizadas com sucesso.",
      total: relacionamentos.length,
    });
  } catch (err: any) {
    console.error("Erro ao associar módulos:", err);

    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

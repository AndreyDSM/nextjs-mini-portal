import { NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireAdmin } from "@/core/auth/permissions";
import bcrypt from "bcryptjs";
import { usuarioUpdateSchema } from "@/core/usuarios/usuarioSchema";
import { safeUser } from "@/core/usuarios/safeUser";

/**
 * GET /api/usuarios/:id
 */
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const usuario = await prisma.usuario.findUnique({
    where: { id },
    include: {
      cliente: {
        include: {
          modulos: {
            include: { modulo: true },
          },
        },
      },
    },
  });

  if (!usuario) {
    return NextResponse.json(
      { erro: true, mensagem: "Usuário não encontrado." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    sucesso: true,
    usuario: safeUser(usuario),
  });
}

/**
 * PUT /api/usuarios/:id
 */
/**
 * PUT /api/usuarios/:id
 */
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const auth = await requireAdmin();
  if (auth instanceof NextResponse) return auth;

  const body = await req.json();
  const data = usuarioUpdateSchema.parse(body);

  const usuario = await prisma.usuario.findUnique({
    where: { id },
    include: { modulos: true },
  });

  if (!usuario) {
    return NextResponse.json(
      { sucesso: false, erro: "Usuário não encontrado." },
      { status: 404 }
    );
  }

  /**
   * 🔒 Regras de segurança
   */
  if (usuario.perfil === "SUPERADMIN") {
    return NextResponse.json(
      { sucesso: false, erro: "SUPERADMIN não pode ser editado." },
      { status: 403 }
    );
  }

  if (
    auth.perfil === "ADMIN" &&
    data.perfil &&
    data.perfil === "ADMIN"
  ) {
    return NextResponse.json(
      { sucesso: false, erro: "ADMIN não pode promover outro ADMIN." },
      { status: 403 }
    );
  }

  /**
   * 🔐 Hash da senha (se houver)
   */
  let senhaHash: string | undefined;
  if (data.senha) {
    senhaHash = await bcrypt.hash(data.senha, 10);
  }

  /**
   * 🔁 Atualização de módulos (se enviados)
   */
  let modulosUpdate:
    | {
        deleteMany: {};
        create: { moduloId: string; perfilId: string }[];
      }
    | undefined = undefined;

  if (data.modulos) {
    const novosModulos: { moduloId: string; perfilId: string }[] = [];

    for (const m of data.modulos) {
      const modulo = await prisma.modulo.findUnique({
        where: { codigo: m.moduloCodigo },
      });

      if (!modulo) {
        return NextResponse.json(
          { sucesso: false, erro: `MODULO_INVALIDO_${m.moduloCodigo}` },
          { status: 400 }
        );
      }

      const perfil = await prisma.moduloPerfil.findFirst({
        where: {
          moduloId: modulo.id,
          codigo: m.perfilCodigo,
        },
      });

      if (!perfil) {
        return NextResponse.json(
          {
            sucesso: false,
            erro: `PERFIL_INVALIDO_${m.perfilCodigo}_MODULO_${m.moduloCodigo}`,
          },
          { status: 400 }
        );
      }

      novosModulos.push({
        moduloId: modulo.id,
        perfilId: perfil.id,
      });
    }

    modulosUpdate = {
      deleteMany: {},
      create: novosModulos,
    };
  }

  /**
   * 💾 Atualização final
   */
  const atualizado = await prisma.usuario.update({
    where: { id },
    data: {
      nome: data.nome ?? undefined,
      telefone: data.telefone ?? undefined,
      perfil: data.perfil ?? undefined,
      senhaHash: senhaHash ?? undefined,
      ...(modulosUpdate && {
        modulos: modulosUpdate,
      }),
    },
    include: {
      modulos: {
        include: {
          modulo: true,
          perfil: true,
        },
      },
    },
  });

  return NextResponse.json({
    sucesso: true,
    usuario: safeUser(atualizado),
  });
}


export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const auth = await requireAdmin();
  if (auth instanceof NextResponse) return auth;

  // 🔒 Impede excluir a si mesmo (boa prática)
  if (auth.usuarioId === id) {
    return NextResponse.json(
      { sucesso: false, erro: "Você não pode excluir seu próprio usuário." },
      { status: 400 }
    );
  }

  const usuario = await prisma.usuario.findUnique({
    where: { id },
  });

  if (!usuario) {
    return NextResponse.json(
      { sucesso: false, erro: "Usuário não encontrado." },
      { status: 404 }
    );
  }

  // 🔒 ADMIN só pode excluir usuários do próprio cliente
  if (
    auth.perfil !== "SUPERADMIN" &&
    usuario.clienteId !== auth.clienteId
  ) {
    return NextResponse.json(
      { sucesso: false, erro: "Acesso não autorizado." },
      { status: 403 }
    );
  }

  // 🧨 DELETE LIMPO (cascade faz o resto)
  await prisma.usuario.delete({
    where: { id },
  });

  return NextResponse.json({
    sucesso: true,
    mensagem: "Usuário excluído com sucesso.",
  });
}

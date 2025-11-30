import { NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireAdmin } from "@/src/backend/auth/permissions";
import bcrypt from "bcryptjs";
import { usuarioUpdateSchema } from "@/src/backend/usuarios/usuarioSchema";
import { safeUser } from "@/src/backend/usuarios/safeUser";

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
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const body = await req.json();
  const data = usuarioUpdateSchema.parse(body);

  const usuario = await prisma.usuario.findUnique({ where: { id } });
  if (!usuario) {
    return NextResponse.json(
      { erro: true, mensagem: "Usuário não encontrado." },
      { status: 404 }
    );
  }

  let senhaHash: string | undefined = undefined;
  if (data.senha) senhaHash = await bcrypt.hash(data.senha, 10);

  const atualizado = await prisma.usuario.update({
    where: { id },
    data: {
      nome: data.nome ?? usuario.nome,
      telefone: data.telefone ?? usuario.telefone,
      perfil: data.perfil ?? usuario.perfil,
      senhaHash: senhaHash ?? usuario.senhaHash,
    },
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

  return NextResponse.json({
    sucesso: true,
    usuario: safeUser(atualizado),
  });
}

/**
 * DELETE /api/usuarios/:id
 */
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const usuario = await prisma.usuario.findUnique({ where: { id } });

  if (!usuario) {
    return NextResponse.json(
      { erro: true, mensagem: "Usuário não encontrado." },
      { status: 404 }
    );
  }

  await prisma.usuario.delete({ where: { id } });

  return NextResponse.json({
    sucesso: true,
    mensagem: "Usuário excluído com sucesso.",
  });
}

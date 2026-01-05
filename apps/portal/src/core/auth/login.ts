import prisma from "@brportais/prisma";
import bcrypt from "bcryptjs";
import { gerarToken } from "@/src/core/lib/jwt";

/**
 * LOGIN SERVICE
 * - Seguro
 * - Multi-tenant
 * - LGPD compliant
 */
export async function loginService(
  email: string,
  senha: string,
  clienteId?: string
) {
  /**
   * =====================================================
   * 1) LOGIN SUPERADMIN (fora do tenant)
   * =====================================================
   */
  const usuarioSuper = await prisma.usuario.findFirst({
    where: {
      email,
      perfil: "SUPERADMIN",
    },
    select: {
      id: true,
      nome: true,
      perfil: true,
      senhaHash: true,
    },
  });

  if (usuarioSuper) {
    const senhaOk = await bcrypt.compare(
      senha,
      usuarioSuper.senhaHash ?? ""
    );

    if (!senhaOk) {
      return { sucesso: false, mensagem: "Credenciais inválidas." };
    }

    const token = gerarToken({
      sub: usuarioSuper.id,
      perfil: "SUPERADMIN",
      clienteId: null,
      modulos: ["ADMIN"],
    });

    return {
      sucesso: true,
      usuario: {
        id: usuarioSuper.id,
        nome: usuarioSuper.nome,
        perfil: "SUPERADMIN",
        clienteId: null,
        modulos: ["ADMIN"],
      },
      token,
    };
  }

  /**
   * =====================================================
   * 2) LOGIN NORMAL (multi-tenant obrigatório)
   * =====================================================
   */
  if (!clienteId) {
    return {
      sucesso: false,
      mensagem: "Cliente não identificado (multi-tenant).",
    };
  }

  const usuario = await prisma.usuario.findFirst({
    where: {
      email,
      clienteId,
    },
    select: {
      id: true,
      nome: true,
      perfil: true,
      clienteId: true,
      senhaHash: true,
      cliente: {
        select: {
          modulos: {
            select: {
              modulo: {
                select: { nome: true },
              },
            },
          },
        },
      },
    },
  });

  if (!usuario || !usuario.senhaHash) {
    return { sucesso: false, mensagem: "Credenciais inválidas." };
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senhaHash);

  if (!senhaValida) {
    return { sucesso: false, mensagem: "Credenciais inválidas." };
  }

  const modulos =
    usuario.cliente?.modulos.map((m) => m.modulo.nome) ?? [];

  const token = gerarToken({
    sub: usuario.id,
    perfil: usuario.perfil,
    clienteId: usuario.clienteId,
    modulos,
  });

  return {
    sucesso: true,
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      perfil: usuario.perfil,
      clienteId: usuario.clienteId,
      modulos,
    },
    token,
  };
}

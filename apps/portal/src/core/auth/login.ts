import { prisma } from "@brportais/prisma";
import bcrypt from "bcryptjs";
import { gerarToken } from "@/core/lib/jwt";

/**
 * LOGIN SERVICE
 * - Multi-tenant
 * - RBAC por módulo
 * - SUPERADMIN fora do tenant
 */
export async function loginService(
  email: string,
  senha: string,
  clienteId?: string
) {
  /**
   * =====================================================
   * 1️⃣ LOGIN SUPERADMIN (fora do tenant)
   * =====================================================
   */
  const superadmin = await prisma.usuario.findFirst({
    where: {
      email,
      perfil: "SUPERADMIN",
    },
    select: {
      id: true,
      nome: true,
      senhaHash: true,
      perfil: true,
    },
  });

  if (superadmin) {
    const senhaOk = await bcrypt.compare(
      senha,
      superadmin.senhaHash ?? ""
    );

    if (!senhaOk) {
      return { sucesso: false, mensagem: "Credenciais inválidas." };
    }

    const token = gerarToken({
      sub: superadmin.id,
      perfil: "SUPERADMIN",
      clienteId: null,
      modulos: [],
    });

    return {
      sucesso: true,
      usuario: {
        id: superadmin.id,
        nome: superadmin.nome,
        perfil: "SUPERADMIN",
        clienteId: null,
        modulos: [],
      },
      token,
    };
  }

  /**
   * =====================================================
   * 2️⃣ LOGIN NORMAL (tenant obrigatório)
   * =====================================================
   */
  if (!clienteId) {
    return {
      sucesso: false,
      mensagem: "Cliente não identificado (multi-tenant obrigatório).",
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
    },
  });

  if (!usuario || !usuario.senhaHash) {
    return { sucesso: false, mensagem: "Credenciais inválidas." };
  }

  const senhaValida = await bcrypt.compare(
    senha,
    usuario.senhaHash
  );

  if (!senhaValida) {
    return { sucesso: false, mensagem: "Credenciais inválidas." };
  }

  /**
   * =====================================================
   * 3️⃣ Buscar permissões reais do usuário (RBAC)
   * =====================================================
   */
  const permissoes = await prisma.usuarioModuloPerfil.findMany({
    where: {
      usuarioId: usuario.id,
    },
    select: {
      modulo: {
        select: {
          codigo: true,
          nome: true,
        },
      },
      perfil: {
        select: {
          codigo: true,
          nome: true,
        },
      },
    },
  });

  /**
   * Exemplo de saída:
   * [
   *   { modulo: { codigo: "ALMOXARIFADO" }, perfil: { codigo: "ALMOXARIFE" } }
   * ]
   */
  const modulos = permissoes.map((p) => ({
    modulo: p.modulo.codigo,
    perfil: p.perfil.codigo,
  }));

  /**
   * =====================================================
   * 4️⃣ Gerar token JWT
   * =====================================================
   */
  const token = gerarToken({
    sub: usuario.id,
    perfil: usuario.perfil, // ADMIN | USUARIO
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

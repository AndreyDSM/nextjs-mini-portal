import { prisma } from "@brportais/prisma";
import bcrypt from "bcryptjs";
import { gerarToken } from "../lib/token";

export async function loginService(
  email: string,
  senha: string,
  clienteId?: string
) {
  // 1) Tenta buscar SUPERADMIN
  const usuarioSuper = await prisma.usuario.findFirst({
    where: {
      email,
      perfil: "SUPERADMIN",
    },
  });

  if (usuarioSuper) {
    const senhaOk = await bcrypt.compare(senha, usuarioSuper.senhaHash || "");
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
      usuario: usuarioSuper,
      token,
    };
  }

  // 2) Validação normal (usuário comum precisa de clienteId)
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
    include: {
      cliente: {
        select: {
          modulos: {
            select: {
              modulo: { select: { nome: true } },
            },
          },
        },
      },
    },
  });

  if (!usuario || !usuario.senhaHash) {
    return { sucesso: false, mensagem: "Credenciais inválidas." };
  }

  const valid = await bcrypt.compare(senha, usuario.senhaHash);
  if (!valid) {
    return { sucesso: false, mensagem: "Credenciais inválidas." };
  }

  const modulos = usuario.cliente?.modulos.map((m) => m.modulo.nome) ?? [];

  const token = gerarToken({
    sub: usuario.id,
    perfil: usuario.perfil,
    clienteId: usuario.clienteId,
    modulos,
  });

  return {
    sucesso: true,
    usuario,
    token,
  };
}

import { prisma } from "@brportais/prisma";
import { validarToken, AuthTokenPayload } from "../lib/jwt";

export async function meService(token: string) {
  const payload = validarToken(token) as AuthTokenPayload | null;
  if (!payload) return null;

  /**
   * 🔹 ADMIN / SUPERADMIN
   * → herda todos os módulos do cliente
   */
  if (payload.perfil === "ADMIN" || payload.perfil === "SUPERADMIN") {
    const cliente = await prisma.cliente.findUnique({
      where: { id: payload.clienteId! },
      select: {
        id: true,
        nome: true,
        modulos: {
          select: {
            modulo: {
              select: {
                codigo: true,
              },
            },
          },
        },
      },
    });

    if (!cliente) return null;

    return {
      id: payload.sub,
      nome: "Administrador",
      perfil: payload.perfil,
      clienteId: cliente.id,
      modulos: cliente.modulos.map((m) => ({
        modulo: m.modulo.codigo,
        perfil: "ADMIN",
      })),
    };
  }

  /**
   * 🔹 USUÁRIOS NORMAIS
   */
  const user = await prisma.usuario.findUnique({
    where: { id: payload.sub },
    select: {
      id: true,
      nome: true,
      perfil: true,
      clienteId: true,
      modulos: {
        select: {
          modulo: {
            select: { codigo: true },
          },
          perfil: {
            select: { codigo: true },
          },
        },
      },
    },
  });

  if (!user) return null;

  return {
    id: user.id,
    nome: user.nome,
    perfil: user.perfil,
    clienteId: user.clienteId,
    modulos: user.modulos.map((m) => ({
      modulo: m.modulo.codigo,
      perfil: m.perfil.codigo,
    })),
  };
}

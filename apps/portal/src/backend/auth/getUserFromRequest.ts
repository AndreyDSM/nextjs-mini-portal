import { cookies } from "next/headers";
import { validarToken, Claims } from "../lib/token";
import { prisma } from "@/src/backend/lib/prisma";

/**
 * Obtém o usuário autenticado A PARTIR DO COOKIE auth.token
 * e retorna as informações essenciais do usuário + cliente.
 */
export async function getUserFromRequest() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth.token")?.value;

  if (!token) return null;

  const decoded = validarToken(token) as Claims | null;
  if (!decoded) return null;

  const usuario = await prisma.usuario.findUnique({
    where: { id: decoded.sub },
    include: {
      cliente: true,
    },
  });

  if (!usuario) return null;

  return {
    tokenClaims: decoded,
    usuarioId: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    perfil: usuario.perfil,
    clienteId: usuario.clienteId,
    cliente: usuario.cliente,
    modulos: decoded.modulos,
  };
}

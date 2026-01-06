import {prisma} from "@brportais/prisma";
import { validarToken } from "../lib/jwt";

export async function meService(token: string) {
  const payload: any = validarToken(token);
  if (!payload) return null;

  const user = await prisma.usuario.findUnique({
    where: { id: payload.id },
  });

  return user;
}

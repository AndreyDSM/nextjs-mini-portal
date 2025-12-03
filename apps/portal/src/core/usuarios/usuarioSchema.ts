import { z } from "zod";
import { PerfilUsuario } from "@brportais/prisma";

export const usuarioCreateSchema = z.object({
  nome: z.string().min(2),
  email: z.string().email(),
  cpf: z.string().min(11),
  telefone: z.string().optional(),
  senha: z.string().min(6),
  perfil: z.nativeEnum(PerfilUsuario),
  clienteId: z.string().uuid().optional(),
});

export const usuarioUpdateSchema = z.object({
  nome: z.string().min(2).optional(),
  email: z.string().email().optional(),
  cpf: z.string().min(11).optional(),
  telefone: z.string().optional(),
  senha: z.string().min(6).optional(),
  perfil: z.nativeEnum(PerfilUsuario).optional(),
});

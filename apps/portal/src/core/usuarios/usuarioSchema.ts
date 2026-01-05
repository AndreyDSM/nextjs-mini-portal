import { z } from "zod";
import { PerfilUsuario } from "@brportais/prisma";
import { isValidCPF } from "@/src/core/utils/documentos";

export const usuarioCreateSchema = z.object({
  nome: z.string().min(2, "Nome deve ter ao menos 2 caracteres"),

  email: z.string().email("E-mail inválido"),

  cpf: z.preprocess(
    (value) => String(value).replace(/\D/g, ""),
    z
      .string()
      .length(11, "CPF deve conter exatamente 11 dígitos")
      .refine(isValidCPF, { message: "CPF inválido" })
  ),

  telefone: z.string().optional(),

  senha: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),

  perfil: z.nativeEnum(PerfilUsuario),

  clienteId: z.string().uuid().optional(),
});


export const usuarioUpdateSchema = z.object({
  nome: z.string().min(2).optional(),

  email: z.string().email().optional(),

  cpf: z.preprocess(
    (value) => (value ? String(value).replace(/\D/g, "") : value),
    z
      .string()
      .length(11, "CPF deve conter exatamente 11 dígitos")
      .refine(isValidCPF, { message: "CPF inválido" })
      .optional()
  ),

  telefone: z.string().optional(),

  senha: z.string().min(6).optional(),

  perfil: z.nativeEnum(PerfilUsuario).optional(),
});


import { z } from "zod";
import { PerfilUsuario } from "@prisma/client";
import { isValidCPF } from "@/core/utils/documentos";

/**
 * ============================
 * MÓDULOS + PERFIS
 * ============================
 */
const moduloPerfilSchema = z.object({
  moduloCodigo: z.string().min(1),
  perfilCodigo: z.string().min(1),
});

/**
 * ============================
 * CREATE
 * ============================
 */
export const usuarioCreateSchema = z.object({
  nome: z.string().min(2, "Nome deve ter ao menos 2 caracteres"),

  email: z.string().email("E-mail inválido"),

  cpf: z.preprocess(
    (value) => {
      if (typeof value !== "string") return value;
      return value.replace(/\D/g, "");
    },
    z
      .string()
      .length(11, "CPF deve conter exatamente 11 dígitos")
      .refine((cpf) => isValidCPF(cpf), {
        message: "CPF inválido",
      })
  ),

  telefone: z.string().optional(),

  senha: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),

  perfil: z.nativeEnum(PerfilUsuario),

  /**
   * ⚠️ Apenas SUPERADMIN envia clienteId
   */
  clienteId: z.string().uuid().optional(),

  /**
   * 📦 Permissões por módulo
   */
  modulos: z.array(moduloPerfilSchema).optional(),
});

/**
 * ============================
 * UPDATE
 * ============================
 */
export const usuarioUpdateSchema = z.object({
  nome: z.string().min(2).optional(),

  telefone: z.string().optional(),

  senha: z.string().min(6).optional(),

  perfil: z.nativeEnum(PerfilUsuario).optional(),

  modulos: z.array(moduloPerfilSchema).optional(),
});

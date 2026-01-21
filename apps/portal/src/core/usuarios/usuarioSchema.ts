import { z } from "zod";
import { PerfilUsuario } from "@prisma/client";
import { isValidCPF, limparDocumento } from "@/core/utils/documentos";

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
  nome: z.string().min(2),
  email: z.string().email(),
  cpf: z.string().optional(),
  telefone: z.string().optional(),
  senha: z.string().min(6),
  perfil: z.enum(["ADMIN", "USUARIO"]),

  modulos: z.array(
    z.object({
      moduloCodigo: z.string(),
      perfilCodigo: z.string(),
    })
  ).optional(),

  orgaos: z.array(z.string().uuid()).optional(), // 👈 NOVO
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

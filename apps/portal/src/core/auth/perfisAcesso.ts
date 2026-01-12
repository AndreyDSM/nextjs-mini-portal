import { PerfilUsuario } from "@prisma/client";

export const GLOBAL_ROLES = {
  ADMIN_E_USUARIO: ["ADMIN", "USUARIO", "SUPERADMIN"] as PerfilUsuario[],
  ADMIN_ONLY: ["ADMIN", "SUPERADMIN"] as PerfilUsuario[],
  SUPERADMIN_ONLY: ["SUPERADMIN"] as PerfilUsuario[],
};

export const MODULE_PERMISSIONS = {
  ALMOXARIFADO: {
    CONSULTAR: ["SOLICITANTE", "ALMOXARIFE", "GESTOR"],
    OPERAR: ["ALMOXARIFE", "GESTOR"],
    APROVAR: ["GESTOR"],
    GERENCIAR: ["GESTOR"],
  },
};


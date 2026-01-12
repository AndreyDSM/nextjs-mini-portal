import { NextRequest, NextResponse } from "next/server";
import { requireTenantRole } from "./permissions";
import { requireModuloPermission } from "./requireModulePermission";
import { PerfilUsuario } from "@prisma/client";

type GuardConfig = {
  globalRoles: PerfilUsuario[];
  modulo?: string;
  moduloPerfis?: string[];
};

export async function guard(
  req: NextRequest,
  config: GuardConfig
) {
  const auth = await requireTenantRole(req, config.globalRoles);
  if (auth instanceof NextResponse) return auth;

  if (auth.perfil === "SUPERADMIN") {
    return auth;
  }

  if (config.modulo && config.moduloPerfis) {
    const perm = await requireModuloPermission(
      auth.usuarioId,
      config.modulo,
      config.moduloPerfis
    );

    if (perm instanceof NextResponse) return perm;
  }

  return auth;
}

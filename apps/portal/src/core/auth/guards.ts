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
  /**
   * 1️⃣ Validação de perfil global (tenant)
   */
  const auth = await requireTenantRole(req, config.globalRoles);
  if (auth instanceof NextResponse) return auth;

  /**
   * 2️⃣ SUPERADMIN
   * - Fora do tenant
   * - Acesso total
   */
  if (auth.perfil === "SUPERADMIN") {
    return auth;
  }

  /**
   * 3️⃣ ADMIN
   * - Dentro do tenant
   * - Acesso total a TODOS os módulos
   */
  if (auth.perfil === "ADMIN") {
    return auth;
  }

  /**
   * 4️⃣ USUARIO
   * - Precisa ter permissão explícita no módulo
   */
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

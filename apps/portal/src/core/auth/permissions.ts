import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "./getUserFromRequest";
import { resolveTenant } from "@/core/tenants/resolveTenant";
import { PerfilUsuario } from "@prisma/client";

/**
 * -----------------------------
 * AUTENTICAÇÃO BÁSICA
 * -----------------------------
 */
export async function requireAuth() {
  const user = await getUserFromRequest();

  if (!user) {
    return NextResponse.json(
      { erro: "Não autenticado" },
      { status: 401 }
    );
  }

  return user;
}

/**
 * -----------------------------
 * ADMIN / SUPERADMIN
 * -----------------------------
 */
export async function requireAdmin() {
  const user = await requireAuth();
  if (user instanceof NextResponse) return user;

  if (user.perfil !== "ADMIN" && user.perfil !== "SUPERADMIN") {
    return NextResponse.json(
      { erro: "Acesso permitido somente a ADMIN ou SUPERADMIN" },
      { status: 403 }
    );
  }

  return user;
}

/**
 * -----------------------------
 * SUPERADMIN
 * -----------------------------
 */
export async function requireSuperAdmin() {
  const user = await requireAuth();
  if (user instanceof NextResponse) return user;

  if (user.perfil !== "SUPERADMIN") {
    return NextResponse.json(
      { erro: "Acesso exclusivo do SUPERADMIN" },
      { status: 403 }
    );
  }

  return user;
}

/**
 * -----------------------------
 * 🔒 ADMIN DO TENANT (CRÍTICO)
 * -----------------------------
 */
export async function requireTenantAdmin(req: NextRequest) {
  const user = await requireAdmin();
  if (user instanceof NextResponse) return user;

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  if (
    user.perfil !== "SUPERADMIN" &&
    user.clienteId !== tenant.clienteId
  ) {
    return NextResponse.json(
      { erro: "Acesso não autorizado para este cliente." },
      { status: 403 }
    );
  }

  return {
    usuarioId: user.usuarioId,
    clienteId: user.clienteId,
    perfil: user.perfil,
    tenantClienteId: tenant.clienteId,
  };
}

export async function requireTenantRole(
  req: NextRequest,
  roles: PerfilUsuario[]
) {
  const user = await requireAuth();
  if (user instanceof NextResponse) return user;

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  // SUPERADMIN sempre passa
  if (user.perfil === "SUPERADMIN") {
    return {
      usuarioId: user.usuarioId,
      clienteId: tenant.clienteId,
      perfil: user.perfil,
    };
  }

  // Valida tenant
  if (user.clienteId !== tenant.clienteId) {
    return NextResponse.json(
      { erro: "Acesso não autorizado para este cliente." },
      { status: 403 }
    );
  }

  // Valida perfil
  if (!roles.includes(user.perfil)) {
    return NextResponse.json(
      { erro: "Perfil sem permissão para esta ação." },
      { status: 403 }
    );
  }

  return {
    usuarioId: user.usuarioId,
    clienteId: tenant.clienteId,
    perfil: user.perfil,
  };
}


import { NextResponse } from "next/server";
import { getUserFromRequest } from "./getUserFromRequest";

export async function requireAuth() {
  const user = await getUserFromRequest();
  if (!user) {
    return NextResponse.json({ erro: "Não autenticado" }, { status: 401 });
  }
  return user;
}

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

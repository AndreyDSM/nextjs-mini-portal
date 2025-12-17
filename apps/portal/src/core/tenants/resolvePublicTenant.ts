import { NextRequest, NextResponse } from "next/server";
import { findTenantByDomain } from "./findTenantByDomain";

export async function resolvePublicTenant(req: NextRequest) {
  const host =
    req.headers.get("x-forwarded-host")?.split(":")[0] ||
    req.headers.get("host")?.split(":")[0] ||
    null;

  if (!host) {
    return NextResponse.json(
      { sucesso: false, erro: "DOMINIO_NAO_IDENTIFICADO" },
      { status: 400 }
    );
  }

  const cliente = await findTenantByDomain(host);

  if (!cliente) {
    return NextResponse.json(
      { sucesso: false, erro: "CLIENTE_NAO_ENCONTRADO" },
      { status: 404 }
    );
  }

  return {
    clienteId: cliente.id,
    cliente,
  };
}

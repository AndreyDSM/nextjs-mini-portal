import { prisma } from "@brportais/prisma";
import { NextResponse } from "next/server";

/**
 * ============================
 * PERMISSÃO POR MÓDULO (RBAC)
 * ============================
 */
export async function requireModuloPermission(
  usuarioId: string,
  moduloCodigo: string,
  perfisPermitidos: string[]
) {
  const permitido = await prisma.usuarioModuloPerfil.findFirst({
    where: {
      usuarioId,
      modulo: { codigo: moduloCodigo },
      perfil: {
        codigo: { in: perfisPermitidos },
      },
    },
  });

  if (!permitido) {
    return NextResponse.json(
      { erro: "Sem permissão no módulo." },
      { status: 403 }
    );
  }

  return true;
}

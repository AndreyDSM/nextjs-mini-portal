import { NextRequest, NextResponse } from "next/server";
import { getClienteByRequest } from "./getClienteByRequest";
import prisma from "@brportais/prisma";
import { z } from "zod";

const uuidSchema = z.string().uuid();

export async function resolveTenant(req: NextRequest) {
  // 1️⃣ Tenta identificar pelo domínio (multi-tenant automático)
  const cliente = await getClienteByRequest(req);

  if (cliente) {
    return { clienteId: cliente.id, cliente };
  }

  // 2️⃣ Tenta identificar pelo x-cliente-id
  const header = req.headers.get("x-cliente-id");

  if (!header || header.trim() === "") {
    return NextResponse.json(
      { sucesso: false, erro: "CLIENTE_NAO_IDENTIFICADO" },
      { status: 400 }
    );
  }

  const parsed = uuidSchema.safeParse(header.trim());

  if (!parsed.success) {
    return NextResponse.json(
      { sucesso: false, erro: "CLIENTE_HEADER_INVALIDO" },
      { status: 400 }
    );
  }

  const clienteFromHeader = await prisma.cliente.findUnique({
    where: { id: parsed.data },
  });

  if (!clienteFromHeader) {
    return NextResponse.json(
      { sucesso: false, erro: "CLIENTE_INVALIDO" },
      { status: 400 }
    );
  }

  return { clienteId: clienteFromHeader.id, cliente: clienteFromHeader };
}

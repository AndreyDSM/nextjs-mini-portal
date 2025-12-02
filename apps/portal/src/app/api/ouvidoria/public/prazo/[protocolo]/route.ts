import { NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { getUserFromRequest } from "@/src/backend/auth/getUserFromRequest";
import { z } from "zod";

const uuidSchema = z.string().uuid();

export async function GET(
  req: Request,
  context: { params: Promise<{ protocolo: string }> }
) {
  const { protocolo } = await context.params;

  console.log("🔍 Protocolo recebido:", protocolo);

  if (!protocolo || protocolo.trim() === "") {
    return NextResponse.json(
      { sucesso: false, erro: "PROTOCOLO_OBRIGATORIO" },
      { status: 400 }
    );
  }

  const headerClienteId = req.headers.get("x-cliente-id");

  if (!headerClienteId || headerClienteId.trim() === "") {
    return NextResponse.json(
      { sucesso: false, erro: "CLIENTE_HEADER_OBRIGATORIO" },
      { status: 400 }
    );
  }

  const parsed = uuidSchema.safeParse(headerClienteId.trim());
  if (!parsed.success) {
    return NextResponse.json(
      { sucesso: false, erro: "CLIENTE_HEADER_INVALIDO" },
      { status: 400 }
    );
  }

  const clienteId = parsed.data;

  const clienteDb = await prisma.cliente.findUnique({
    where: { id: clienteId },
  });

  if (!clienteDb) {
    return NextResponse.json(
      { sucesso: false, erro: "CLIENTE_INVALIDO" },
      { status: 400 }
    );
  }

  const user = await getUserFromRequest();
  console.log("🔍 Usuário autenticado:", user?.usuarioId ?? "NÃO");

  console.log("🔍 Consultando prazo:", { clienteId, protocolo });

  const dados = await prisma.manifestacao.findFirst({
    where: { clienteId, protocolo },
    select: { prazoResposta: true },
  });

  if (!dados) {
    return NextResponse.json(
      { sucesso: false, erro: "PROTOCOLO_NAO_ENCONTRADO" },
      { status: 404 }
    );
  }

  return NextResponse.json({ sucesso: true, prazo: dados.prazoResposta });
}

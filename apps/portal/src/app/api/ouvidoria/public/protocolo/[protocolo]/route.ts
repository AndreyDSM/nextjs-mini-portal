import { NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { getUserFromRequest } from "@/src/backend/auth/getUserFromRequest";
import { getClienteByRequest } from "@/src/backend/tenants/getClienteByRequest";

export async function GET(req: Request, { params }: any) {
  const user = await getUserFromRequest();

  let cliente =
    user?.cliente ??
    (await getClienteByRequest(req as any));

  if (!cliente) {
    return NextResponse.json(
      { sucesso: false, erro: "CLIENTE_NAO_ENCONTRADO" },
      { status: 400 }
    );
  }

  // 🔒 validar cliente no banco
  const clienteDb = await prisma.cliente.findUnique({
    where: { id: cliente.id },
  });

  if (!clienteDb) {
    return NextResponse.json(
      { sucesso: false, erro: "CLIENTE_INVALIDO" },
      { status: 400 }
    );
  }

  const manifestacao = await prisma.manifestacao.findFirst({
    where: {
      clienteId: cliente.id,
      protocolo: params.protocolo,
    },
    include: { respostas: true },
  });

  if (!manifestacao) {
    return NextResponse.json(
      { sucesso: false, erro: "PROTOCOLO_NAO_ENCONTRADO" },
      { status: 404 }
    );
  }

  return NextResponse.json({ sucesso: true, manifestacao });
}

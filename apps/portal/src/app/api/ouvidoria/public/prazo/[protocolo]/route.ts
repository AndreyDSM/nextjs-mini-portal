import { NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { getClienteByRequest } from "@/src/backend/tenants/getClienteByRequest";
import { getUserFromRequest } from "@/src/backend/auth/getUserFromRequest";

export async function GET(req: Request, { params }: any) {
  const user = await getUserFromRequest();
  const cliente =
    user?.cliente ||
    (await getClienteByRequest(req as any));

  if (!cliente) {
    return NextResponse.json(
      { sucesso: false, erro: "CLIENTE_NAO_ENCONTRADO" },
      { status: 400 }
    );
  }

  const dados = await prisma.manifestacao.findFirst({
    where: {
      clienteId: cliente.id,
      protocolo: params.protocolo,
    },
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

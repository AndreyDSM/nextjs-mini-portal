export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "./../../../../backend/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const dominio = searchParams.get("dominio");

  if (!dominio) {
    return NextResponse.json(
      { erro: "domínio não informado" },
      { status: 400 }
    );
  }

  const cliente = await prisma.cliente.findFirst({
    where: { dominio },
  });

  if (!cliente) {
    return NextResponse.json(
      { erro: "cliente não encontrado" },
      { status: 404 }
    );
  }

  return NextResponse.json({ cliente });
}

import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ servidorId: string }> }
) {
  try {
    const { servidorId } = await context.params;

    const vinculos = await prisma.servidorVinculo.findMany({
      where: {
        servidorId,
      },
      orderBy: { inicio: "desc" },
      select: {
        tipoVinculo: true,
        inicio: true,
        fim: true,
        cargo: { select: { nome: true } },
        orgao: { select: { nome: true } },
      },
    });

    return NextResponse.json({ sucesso: true, vinculos });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

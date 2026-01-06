import { NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  let dominio = searchParams.get("dominio");
  if (!dominio) {
    return NextResponse.json(
      { sucesso: false, erro: "Domínio não informado" },
      { status: 400 }
    );
  }

  // remove porta se vier host:3000
  const semPorta = dominio.split(":")[0];
  const dominioComPorta = `${semPorta}:3000`;

  try {
    const cliente = await prisma.cliente.findFirst({
      where: {
        OR: [
          { dominio: semPorta },
          { dominio: dominioComPorta },
          { dominio: dominio },

          { dominioDev: semPorta },
          { dominioDev: dominioComPorta },
          { dominioDev: dominio },
        ],
      },
    });

    if (!cliente) {
      return NextResponse.json(
        { sucesso: false, erro: "Cliente não encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      sucesso: true,
      cliente,
    });
  } catch (err) {
    console.error("Erro na API de tenants:", err);
    return NextResponse.json(
      { sucesso: false, erro: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}

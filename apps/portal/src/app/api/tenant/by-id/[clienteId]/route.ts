import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ clienteId: string }> }
) {
  try {
    const { clienteId } = await context.params;

    if (!clienteId) {
      return NextResponse.json(
        { sucesso: false, mensagem: "ClienteId não informado." },
        { status: 400 }
      );
    }

    const cliente = await prisma.cliente.findFirst({
      where: {
        id: clienteId,
        ativo: true,
      },
      select: {
        id: true,
        nome: true,
        dominio: true,
        dominioDev: true,
        logoUrl: true,
        modulos: {
          where: { ativo: true },
          select: {
            modulo: {
              select: { nome: true },
            },
          },
        },
      },
    });

    if (!cliente) {
      return NextResponse.json(
        { sucesso: false, mensagem: "Cliente não encontrado." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      sucesso: true,
      cliente: {
        id: cliente.id,
        nome: cliente.nome,
        dominio: cliente.dominio,
        dominioDev: cliente.dominioDev,
        logoUrl: cliente.logoUrl,
        modulos: cliente.modulos.map((m) => m.modulo.nome),
      },
    });
  } catch (err: any) {
    console.error("❌ tenant/by-id error:", err);
    return NextResponse.json(
      { sucesso: false, mensagem: "Erro ao resolver tenant." },
      { status: 500 }
    );
  }
}

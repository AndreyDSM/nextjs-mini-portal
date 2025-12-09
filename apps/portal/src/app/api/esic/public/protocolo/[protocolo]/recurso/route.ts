import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";

export async function POST(
  req: NextRequest,
  { params }: { params: { protocolo: string } }
) {
  try {
    const clienteId = req.headers.get("x-cliente-id");
    if (!clienteId) {
      return NextResponse.json(
        { sucesso: false, erro: "Cliente não identificado." },
        { status: 400 }
      );
    }

    const protocolo = params.protocolo;

    // Busca o pedido pelo protocolo
    const pedido = await prisma.esicPedido.findFirst({
      where: { protocolo, clienteId },
      include: { recursos: true }
    });

    if (!pedido) {
      return NextResponse.json(
        { sucesso: false, erro: "Protocolo não encontrado." },
        { status: 404 }
      );
    }

    const body = await req.json();

    const justificativa: string = body.justificativa;
    const nome: string | null = body.nome ?? null;
    const email: string | null = body.email ?? null;

    if (!justificativa) {
      return NextResponse.json(
        { sucesso: false, erro: "Justificativa é obrigatória." },
        { status: 400 }
      );
    }

    // Próximo nível
    const nivel = pedido.recursos.length + 1;

    // Cria o recurso corretamente
    const recurso = await prisma.esicRecurso.create({
      data: {
        pedidoId: pedido.id, // <-- ESSENCIAL
        nivel,
        justificativa,
        solicitanteNome: nome,
        solicitanteEmail: email
      }
    });

    return NextResponse.json(
      { sucesso: true, recurso },
      { status: 201 }
    );

  } catch (erro: any) {
    return NextResponse.json(
      { sucesso: false, erro: erro.message },
      { status: 500 }
    );
  }
}

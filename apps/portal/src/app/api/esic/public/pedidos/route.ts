import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";
import { z } from "zod";

const schema = z.object({
  assunto: z.string().min(3),
  descricao: z.string().min(10),
  anexosSolicitante: z.any().optional(),
  nome: z.string().optional(),
  email: z.string().email().optional(),
  telefone: z.string().optional(),
  anonimo: z.boolean().default(false),
});

export async function POST(req: NextRequest) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const body = await req.json();
    const { nome, email, telefone, assunto, descricao, anonimo } = body;

    // 🔹 Validação mínima
    if (!assunto || assunto.trim() === "") {
      return NextResponse.json(
        { sucesso: false, erro: "O campo 'assunto' é obrigatório." },
        { status: 400 }
      );
    }

    if (!descricao || descricao.trim() === "") {
      return NextResponse.json(
        { sucesso: false, erro: "O campo 'descricao' é obrigatório." },
        { status: 400 }
      );
    }

    // 🔹 Gerar protocolo único
    const random = Math.random().toString(36).substring(2, 7).toUpperCase();
    const protocolo = `ESIC-${new Date().getFullYear()}-${random}`;

    // 🔹 Definir prazo (20 dias corridos)
    const prazoResposta = new Date();
    prazoResposta.setDate(prazoResposta.getDate() + 20);

    // 🔹 Criar o pedido no banco
    const pedido = await prisma.esicPedido.create({
      data: {
        clienteId,
        protocolo,
        assunto,
        descricao,
        anonimo: Boolean(anonimo),
        nome: anonimo ? null : nome,
        email: anonimo ? null : email,
        telefone: anonimo ? null : telefone,
        prazoResposta,
      },
    });

    return NextResponse.json({
      sucesso: true,
      protocolo: pedido.protocolo,
      pedido,
    });
  } catch (err: any) {
    console.error("ERRO AO CRIAR PEDIDO PUBLIC:", err);
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}
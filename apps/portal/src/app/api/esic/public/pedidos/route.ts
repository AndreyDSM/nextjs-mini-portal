import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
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
    // 🔹 Obter tenant via header x-cliente-id
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;

    const body = schema.parse(await req.json());

    // 🔹 Gerar protocolo único
    const protocolo = `ESIC-${Date.now()}-${Math.floor(Math.random() * 9999)}`;

    // 🔹 Definir prazo inicial (20 dias)
    const prazoResposta = new Date(Date.now() + 20 * 24 * 60 * 60 * 1000);

    const pedido = await prisma.esicPedido.create({
      data: {
        clienteId,
        protocolo,
        assunto: body.assunto,
        descricao: body.descricao,
        anexosSolicitante: body.anexosSolicitante ?? null,
        nome: body.anonimo ? null : body.nome,
        email: body.anonimo ? null : body.email,
        telefone: body.anonimo ? null : body.telefone,
        anonimo: body.anonimo,
        canalEntrada: "internet",
        ipSolicitante: req.headers.get("x-real-ip") ?? null,
        prazoResposta,
      },
    });

    return NextResponse.json(
      { sucesso: true, protocolo, pedidoId: pedido.id },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

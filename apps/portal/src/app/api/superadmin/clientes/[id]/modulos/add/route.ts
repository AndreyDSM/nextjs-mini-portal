import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { z } from "zod";

// ☑ Validate body
const schema = z.object({
  modulos: z.array(z.string().uuid()).nonempty(),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: clienteId } = await context.params;

    const body = await req.json();
    const { modulos } = schema.parse(body);

    // 1) Remove associações antigas
    await prisma.clienteModulo.deleteMany({
      where: { clienteId },
    });

    // 2) Cria novas associações
    const created = await prisma.clienteModulo.createMany({
      data: modulos.map((moduloId) => ({
        clienteId,
        moduloId,
      })),
    });

    return NextResponse.json({
      sucesso: true,
      mensagem: "Módulos associados com sucesso.",
      total: created.count,
    });
  } catch (err: any) {
    console.error("Erro ao associar módulos:", err);

    if (err?.issues) {
      return NextResponse.json(
        { sucesso: false, erro: "VALIDACAO", issues: err.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "Erro inesperado" },
      { status: 500 }
    );
  }
}

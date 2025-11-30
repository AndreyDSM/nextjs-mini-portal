import { NextRequest, NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireSuperAdmin } from "@/src/backend/auth/permissions";
import { z } from "zod";

const schema = z.object({
  modulos: z.array(z.string().uuid())
});


export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  const { id: clienteId } = await context.params;
  const { modulos } = schema.parse(await request.json());

  try {
    for (const moduloId of modulos) {
      const exists = await prisma.clienteModulo.findFirst({
        where: { clienteId, moduloId }
      });

      if (!exists) {
        await prisma.clienteModulo.create({
          data: { clienteId, moduloId }
        });
      }
    }

    return NextResponse.json({
      sucesso: true,
      mensagem: "Módulos associados com sucesso."
    });

  } catch (error) {
    console.error("Erro ao associar módulos:", error);

    return NextResponse.json(
      { sucesso: false, mensagem: "Erro inesperado ao associar módulos." },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireSuperAdmin } from "@/src/backend/auth/permissions";
import { z } from "zod";

const schema = z.object({
  modulos: z.array(z.string().uuid()).min(1, "Envie ao menos 1 módulo"),
});

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  const { id: clienteId } = await context.params;
  const { modulos } = schema.parse(await request.json());

  try {
    for (const moduloId of modulos) {
      const relation = await prisma.clienteModulo.findFirst({
        where: { clienteId, moduloId },
      });

      if (relation) {
        await prisma.clienteModulo.delete({
          where: { id: relation.id },
        });
      }
    }

    return NextResponse.json({
      sucesso: true,
      mensagem: "Módulos removidos com sucesso.",
    });

  } catch (error) {
    console.error("Erro ao remover módulos:", error);
    return NextResponse.json(
      { sucesso: false, mensagem: "Erro inesperado ao remover módulos." },
      { status: 500 }
    );
  }
}

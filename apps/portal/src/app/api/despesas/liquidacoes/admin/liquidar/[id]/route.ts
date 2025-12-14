import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import prisma, { FaseDespesa } from "@brportais/prisma";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

const schema = z.object({
  id: z.uuidv4("Id da despesa inválido."),
});

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const { id } = await params;
    const dataParsed = schema.safeParse({ id });

    if (!dataParsed.success) {
      return NextResponse.json(
        { sucesso: false, mensagem: dataParsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const user = await getUserFromRequest();
    const usuarioId = user?.usuarioId;

    if (!usuarioId) {
      return NextResponse.json(
        { sucesso: false, erro: "Não foi possível identificar o usuário." },
        { status: 500 }
      );
    }

    await prisma.despesa.update({
      where: {
        id: dataParsed.data.id,
        usuarioId: usuarioId,
        clienteId: clienteId,
      },
      data: {
        fase: FaseDespesa.LIQUIDACAO,
      },
    });

    return NextResponse.json({ sucesso: true, erro: "Empenho liquidado." });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

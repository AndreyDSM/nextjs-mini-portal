import { NextRequest, NextResponse } from "next/server";
import prisma, { FaseDespesa } from "@brportais/prisma";
import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { requireAdmin } from "@/src/core/auth/permissions";
import z from "zod";

const schema = z.object({
  id: z.uuidv4("Id da despesa inválido."),
});

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

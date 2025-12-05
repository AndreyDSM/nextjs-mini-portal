import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { requireAdmin } from "@/src/core/auth/permissions";
import z from "zod";

const schema = z.object({
  despesaId: z.uuidv4("Id da despesa inválido."),
  valorPago: z.number("Valor pago deve ser número"),
});

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ despesaId: string }> }
) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const body = await req.json();

    const { despesaId } = await params;
    const dataParsed = schema.safeParse({ despesaId, ...body });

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

    await prisma.$transaction([
      prisma.despesa.update({
        where: {
          id: dataParsed.data.despesaId,
          usuarioId: usuarioId,
          clienteId: clienteId,
        },
        data: {
          valorPago: dataParsed.data.valorPago,
        },
      }),
    ]);

    return NextResponse.json({ sucesso: true, erro: "Pagamento realizado." });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

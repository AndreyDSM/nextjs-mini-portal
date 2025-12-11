import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schema = z.object({
  gestorId: z.string(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const usuarioId = admin.usuarioId;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { id } = await context.params;

    const body = schema.parse(await req.json());

    const orgao = await prisma.organizacionalOrgao.update({
      where: { id },
      data: {
        gestorAtualId: body.gestorId,
        usuarioId,
      },
      include: { gestorAtual: true },
    });

    return NextResponse.json({ sucesso: true, orgao });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

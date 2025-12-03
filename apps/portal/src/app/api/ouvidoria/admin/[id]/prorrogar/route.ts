import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schema = z.object({
  dias: z.number().min(1),
  justificativa: z.string().min(3),
});

export async function POST(req: NextRequest, { params }: any) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  const data = schema.parse(await req.json());

  const manifestacao = await prisma.manifestacao.update({
    where: {
      id: params.id,
      clienteId: tenant.clienteId,
    },
    data: {
      prorrogado: true,
      justificativaProrrogacao: data.justificativa,
      prazoResposta: new Date(Date.now() + data.dias * 24 * 60 * 60 * 1000),
    },
  });

  return NextResponse.json({ sucesso: true, manifestacao });
}

import { NextRequest, NextResponse } from "next/server";
import prisma, { StatusManifestacao } from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";
import { z } from "zod";

const schema = z.object({
  status: z.nativeEnum(StatusManifestacao),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const tenant = await resolvePublicTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  const { id } = await context.params;

  const { status } = schema.parse(await req.json());

  const manifestacao = await prisma.manifestacao.update({
    where: {
      id,
      clienteId: tenant.clienteId, 
    },
    data: { status },
  });

  const manifestacaoSerializada = {
    ...manifestacao,
    criadoEm: manifestacao.criadoEm?.toISOString(),
    atualizadoEm: manifestacao.atualizadoEm?.toISOString(),
    prazoResposta: manifestacao.prazoResposta?.toISOString(),
  };

  return NextResponse.json({
    sucesso: true,
    manifestacao: manifestacaoSerializada,
  });
}

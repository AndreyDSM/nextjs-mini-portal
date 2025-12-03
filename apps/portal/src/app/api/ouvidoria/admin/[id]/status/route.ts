import { NextRequest, NextResponse } from "next/server";
import prisma, { StatusManifestacao } from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schema = z.object({
  status: z.nativeEnum(StatusManifestacao),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  // 🔐 Autorização
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  // 🏛 Tenant atual
  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  // 🆔 ID dinâmico — no Next 14/15 precisa de await
  const { id } = await context.params;

  // 📥 Body validado
  const { status } = schema.parse(await req.json());

  // 🔍 Atualização com segurança multitenant
  const manifestacao = await prisma.manifestacao.update({
    where: {
      id,
      clienteId: tenant.clienteId, // 🔒 garante que admin só edita suas manifestações
    },
    data: { status },
  });

  // Caso tenha datas, pode serializar aqui também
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

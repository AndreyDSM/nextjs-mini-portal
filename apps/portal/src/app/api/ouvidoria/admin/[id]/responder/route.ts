import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { StatusManifestacao } from "@brportais/prisma";

const schema = z.object({
  texto: z.string().min(3),
  anexoUrl: z.string().url().optional(),
});

export async function POST(req: NextRequest, { params }: any) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const data = schema.parse(await req.json());

  const resposta = await prisma.respostaOuvidoria.create({
    data: {
      manifestacaoId: params.id,
      texto: data.texto,
      anexoUrl: data.anexoUrl ?? null,
      autorId: admin.usuarioId,
      autorPerfil: admin.perfil,
      autorNome: admin.nome,
    },
  });

  await prisma.manifestacao.update({
    where: { id: params.id },
    data: { status: StatusManifestacao.RESPONDIDO },
  });

  return NextResponse.json({ sucesso: true, resposta });
}

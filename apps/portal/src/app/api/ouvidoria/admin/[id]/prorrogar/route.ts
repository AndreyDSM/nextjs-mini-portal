import { NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireAdmin } from "@/src/backend/auth/permissions";
import { z } from "zod";

const schema = z.object({
  dias: z.number().min(1),
  justificativa: z.string().min(3),
});

export async function POST(req: Request, { params }: any) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const data = schema.parse(await req.json());

  const manifestacao = await prisma.manifestacao.update({
    where: { id: params.id },
    data: {
      prorrogado: true,
      justificativaProrrogacao: data.justificativa,
      prazoResposta: new Date(
        Date.now() + data.dias * 24 * 60 * 60 * 1000
      ),
    },
  });

  return NextResponse.json({ sucesso: true, manifestacao });
}

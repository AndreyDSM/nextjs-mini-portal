import { NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { requireAdmin } from "@/src/backend/auth/permissions";
import { z } from "zod";
import { StatusManifestacao } from "@prisma/client";

const schema = z.object({
  status: z.nativeEnum(StatusManifestacao),
});

export async function PATCH(req: Request, { params }: any) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const { status } = schema.parse(await req.json());

  const manifestacao = await prisma.manifestacao.update({
    where: { id: params.id },
    data: { status },
  });

  return NextResponse.json({ sucesso: true, manifestacao });
}

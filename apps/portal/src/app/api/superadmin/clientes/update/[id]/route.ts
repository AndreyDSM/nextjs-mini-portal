import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {prisma} from "@brportais/prisma";
import { requireSuperAdmin } from "@/core/auth/permissions";
import { uploadFile } from "@/core/storage/uploadFile";
import { validateLogo } from "@/core/storage/logoValidation";

const schema = z.object({
  nome: z.string().min(2).optional(),
  dominio: z.string().min(5).optional(),
  dominioDev: z.string().optional(),
  ativo: z.boolean().optional(),
});

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  const { id } = await context.params;
  const formData = await req.formData();

  const data: any = {};

  if (formData.get("nome")) data.nome = formData.get("nome");
  if (formData.get("dominio")) data.dominio = formData.get("dominio");
  if (formData.get("dominioDev")) data.dominioDev = formData.get("dominioDev");
  if (formData.get("ativo")) data.ativo = formData.get("ativo") === "true";

  const logo = formData.get("logo") as File | null;

  if (logo && logo.size > 0) {
    validateLogo(logo);

    const upload = await uploadFile({
      file: logo,
      bucket: process.env.MAGALU_PUBLIC_BUCKET!,
      folder: "logos/clientes",
    });

    data.logoUrl = upload.url;
  }

  const cliente = await prisma.cliente.update({
    where: { id },
    data,
  });

  return NextResponse.json({ sucesso: true, cliente });
}

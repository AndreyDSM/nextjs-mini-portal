import { NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireSuperAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { isValidCNPJ } from "@/core/utils/documentos";
import { uploadFile } from "@/core/storage/uploadFile";
import { validateLogo } from "@/core/storage/logoValidation";

const schema = z.object({
  nome: z.string().min(2),
  cnpj: z.string(),
  dominio: z.string().min(5),
  dominioDev: z.string().optional(),
});

export async function POST(req: Request) {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  const formData = await req.formData();

  const parsed = schema.safeParse({
    nome: formData.get("nome"),
    cnpj: formData.get("cnpj"),
    dominio: formData.get("dominio"),
    dominioDev: formData.get("dominioDev"),
  });

  if (!parsed.success) {
    return NextResponse.json(
      { sucesso: false, erros: parsed.error.issues.map(e => e.message) },
      { status: 400 }
    );
  }

  const { nome, cnpj, dominio, dominioDev } = parsed.data;

  if (!isValidCNPJ(cnpj)) {
    return NextResponse.json(
      { sucesso: false, mensagem: "CNPJ inválido" },
      { status: 400 }
    );
  }

  const logo = formData.get("logo") as File | null;
  let logoUrl: string | null = null;

  if (logo && logo.size > 0) {
    validateLogo(logo);

    const upload = await uploadFile({
      file: logo,
      bucket: process.env.MAGALU_PUBLIC_BUCKET!,
      folder: "logos/clientes",
    });

    logoUrl = upload.url;
  }

  const cliente = await prisma.cliente.create({
    data: {
      nome,
      cnpj: cnpj.replace(/\D/g, ""),
      dominio,
      dominioDev: dominioDev || null,
      logoUrl,
      ativo: true,
    },
  });

  return NextResponse.json({ sucesso: true, cliente });
}

import { NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireSuperAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { isValidCNPJ } from "@/core/utils/documentos";
import { uploadFile } from "@/core/storage/uploadFile";
import { validateLogo } from "@/core/storage/logoValidation";

/**
 * ============================
 * Schema base (form-data)
 * ============================
 */
const schema = z.object({
  nome: z.string().min(2, "Nome deve ter ao menos 2 caracteres"),
  cnpj: z.string().min(14, "CNPJ inválido"),
  dominio: z.string().min(5, "Domínio inválido"),
  dominioDev: z.string().optional(),
});

/**
 * ============================
 * POST
 * ============================
 */
export async function POST(req: Request) {
  // 1️⃣ Permissão
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  // 2️⃣ FormData
  const formData = await req.formData();

  const parsed = schema.safeParse({
    nome: formData.get("nome"),
    cnpj: formData.get("cnpj"),
    dominio: formData.get("dominio"),
    dominioDev: formData.get("dominioDev"),
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        sucesso: false,
        erros: parsed.error.issues.map((e) => e.message),
      },
      { status: 400 }
    );
  }

  let { nome, cnpj, dominio, dominioDev } = parsed.data;
  cnpj = cnpj.replace(/\D/g, "");

  // 3️⃣ Validação CNPJ
  if (!isValidCNPJ(cnpj)) {
    return NextResponse.json(
      { sucesso: false, mensagem: "CNPJ inválido." },
      { status: 400 }
    );
  }

  // 4️⃣ Verificar duplicidade (CNPJ ou domínio)
  const clienteExistente = await prisma.cliente.findFirst({
    where: {
      OR: [
        { cnpj },
        { dominio },
      ],
    },
  });

  if (clienteExistente) {
    return NextResponse.json(
      {
        sucesso: false,
        mensagem:
          clienteExistente.cnpj === cnpj
            ? "CNPJ já cadastrado."
            : "Domínio já cadastrado.",
      },
      { status: 400 }
    );
  }

  // 5️⃣ Upload da logo (opcional)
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

  // 6️⃣ Criar cliente
  const cliente = await prisma.cliente.create({
    data: {
      nome,
      cnpj,
      dominio,
      dominioDev: dominioDev || null,
      logoUrl,
      ativo: true,
    },
    select: {
      id: true,
      nome: true,
      cnpj: true,
      dominio: true,
      dominioDev: true,
      logoUrl: true,
      ativo: true,
      criadoEm: true,
    },
  });

  return NextResponse.json({ sucesso: true, cliente });
}

import { NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireSuperAdmin } from "@/src/core/auth/permissions";
import { z } from "zod";
import { isValidCNPJ } from "@/src/core/utils/documentos";

const schema = z.object({
  nome: z.string().min(2),
  cnpj: z.string().refine(isValidCNPJ, {
    message: "CNPJ inválido",
  }),
  dominio: z.string().min(5),
  dominioDev: z.string().optional(),
  logoUrl: z.string().optional(),
});

export async function POST(req: Request) {
  const user = await requireSuperAdmin();
  if (user instanceof NextResponse) return user;

  let body: z.infer<typeof schema>;

  try {
    body = schema.parse(await req.json());
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        {
          sucesso: false,
          erros: err.issues.map((e: { message: any; }) => e.message),
        },
        { status: 400 }
      );
    }

    throw err;
  }

  const dominioExiste = await prisma.cliente.findFirst({
    where: { dominio: body.dominio },
  });

  if (dominioExiste) {
    return NextResponse.json(
      { sucesso: false, mensagem: "Domínio já cadastrado." },
      { status: 400 }
    );
  }

  const cliente = await prisma.cliente.create({
    data: {
      nome: body.nome,
      cnpj: body.cnpj.replace(/\D/g, ""),
      dominio: body.dominio,
      dominioDev: body.dominioDev || null,
      logoUrl: body.logoUrl || null,
      ativo: true,
    },
    select: {
      id: true,
      nome: true,
      dominio: true,
      dominioDev: true,
      ativo: true,
    },
  });

  return NextResponse.json({ sucesso: true, cliente });
}

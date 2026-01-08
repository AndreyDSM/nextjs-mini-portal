import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { z } from "zod";
import { pt } from "zod/locales";
import { getUserFromRequest } from "@/core/auth/getUserFromRequest";
import { requireTenantAdmin } from "@/core/auth/permissions";

z.config(pt());

export const schema = z.object({
  nome: z.string().min(1, "Digite um nome válido."),
  cpfCnpj: z.string().min(11, "CPF/CNPJ inválido."),
  tipoPessoa: z.enum(["FISICA", "JURIDICA"]),
});


export async function POST(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;

    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { sucesso: false, erro: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const { nome, cpfCnpj, tipoPessoa } = parsed.data;

    const user = await getUserFromRequest();
    const usuarioId = user?.usuarioId;

    if (!usuarioId) {
      return NextResponse.json(
        { sucesso: false, erro: "Usuário não identificado." },
        { status: 401 }
      );
    }

    // 🔎 1. Verifica se a pessoa já existe
    let pessoa = await prisma.pessoa.findFirst({
      where: {
        clienteId,
        documento: cpfCnpj,
        excluidoEm: null,
      },
    });

    return NextResponse.json({ sucesso: true, despesa }, { status: 201 });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json(
      { sucesso: false, erro: msgError },
      { status: 500 }
    );
  }
}

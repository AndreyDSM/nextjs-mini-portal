import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { z } from "zod";
import { pt } from "zod/locales";
import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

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

    // 🆕 2. Se não existir, cria
    if (!pessoa) {
      pessoa = await prisma.pessoa.create({
        data: {
          clienteId,
          tipo: tipoPessoa,
          nome,
          documento: cpfCnpj,
        },
      });
    }

    // 🔗 3. Cria o credor apontando para pessoaId
    const credor = await prisma.credor.create({
      data: {
        clienteId,
        usuarioId,
        pessoaId: pessoa.id,
      },
    });

    return NextResponse.json(
      { sucesso: true, data: credor },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

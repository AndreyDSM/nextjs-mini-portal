import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { z } from "zod";
import { pt } from "zod/locales";
import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { requireAdmin } from "@/src/core/auth/permissions";

z.config(pt());

export const schema = z.object({
  nome: z.string("Digite um nome válido."),
  cpfCnpj: z.string().refine((v) => !v || v.length >= 11, "CPF/CNPJ inválido."),
  tipoPessoa: z.string().min(1, "Tipo de pessoa é obrigató"),
});

export async function POST(req: NextRequest) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const body = await req.json();
    const dataParsed = await schema.safeParseAsync(body);

    if (!dataParsed.success) {
      const msgError = body.error.issues[0].message;
      return NextResponse.json(
        { sucesso: false, erro: msgError },
        { status: 400 }
      );
    }

    const user = await getUserFromRequest();
    const usuarioId = user?.usuarioId;

    if (!usuarioId) {
      return NextResponse.json(
        { sucesso: false, erro: "Não foi possível localizar o id do usuário." },
        { status: 500 }
      );
    }

    const despesa = await prisma.credor.create({
      data: {
        ...dataParsed.data,
        usuarioId: usuarioId,
        clienteId: clienteId,
        criadoEm: new Date(),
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

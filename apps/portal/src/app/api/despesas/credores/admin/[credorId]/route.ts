import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import prisma from "@brportais/prisma";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";
import { pt } from "zod/locales";

z.config(pt());

const CredorSchema = z.object({
  credorId: z.uuidv4("Id do credor inválido."),
  nome: z.string().optional(),
  cpfCnpj: z
    .string()
    .refine((v) => !v || v.length >= 11, "CPF/CNPJ inválido.")
    .optional(),
  tipoPessoa: z.string().optional(),
});

export async function PUT(req: NextRequest, { params }: { params: Promise<{ credorId: string }> }) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const body = await req.json();
    const { credorId } = await params;
    const inputs = await CredorSchema.safeParseAsync({ credorId, ...body });

    if (!inputs.success) {
      return NextResponse.json(
        { sucesso: false, mensagem: inputs.error.issues[0].message },
        { status: 400 }
      );
    }

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const user = await getUserFromRequest();
    const usuarioId = user?.usuarioId;

    if (!usuarioId) {
      return NextResponse.json(
        { sucesso: false, erro: "Não foi possível identificar o usuário." },
        { status: 500 }
      );
    }

    await prisma.credor.update({
      where: {
        id: inputs.data.credorId,
        usuarioId: usuarioId,
        clienteId: clienteId,
      },
      data: {
        ...(inputs.data.nome && { nome: inputs.data.nome }),
        ...(inputs.data?.cpfCnpj && { cpfCnpj: inputs.data.cpfCnpj }),
        ...(inputs.data?.tipoPessoa && { tipoPessoa: inputs.data.tipoPessoa }),
        atualizadoEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true, mensagem: "Credor atualizado." });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ credorId: string }> }
) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const CredorIdSchema = CredorSchema.pick({
      credorId: true,
    });

    const { credorId } = await params;
    const inputs = await CredorIdSchema.safeParseAsync({ credorId });

    if (!inputs.success) {
      return NextResponse.json(
        { sucesso: false, mensagem: inputs.error.issues[0].message },
        { status: 400 }
      );
    }

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const user = await getUserFromRequest();
    const usuarioId = user?.usuarioId;

    if (!usuarioId) {
      return NextResponse.json(
        { sucesso: false, erro: "Não foi possível identificar o usuário." },
        { status: 500 }
      );
    }

    await prisma.credor.update({
      where: {
        id: inputs.data.credorId,
        usuarioId: usuarioId,
        clienteId: clienteId,
      },
      data: {
        excluidoEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true, mensagem: "Credor excluído." });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { z } from "zod";
import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { requireAdmin } from "@/src/core/auth/permissions";

const schema = z.object({
  nome: z.string().trim().min(3, "O nome deve ter no mínimo 3 caracteres."),
  email: z.email("Digite um email válido").trim(),
  assunto: z.string().min(5, "O assunto deve conter no mínimo 5 caracteres."),
  mensagem: z
    .string()
    .min(10, "A mensagem deve conter no mínimo 5 caracteres."),
  endereco: z.string().min(1, "Endereço é obrigatório."),
  telefone: z
    .string()
    .regex(/^(\(?\d{2}\)?\s?)?(9?\d{4})-?\d{4}$/, "Telefone inválido"),
});

export async function POST(req: NextRequest) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    // 🔹 Multi-tenant seguro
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
    const usuarioId = user?.usuarioId ?? null;
    const date = new Date();

    const fale_conosco_config = await prisma.faleConoscoConfig.create({
      data: {
        email: dataParsed.data.email,
        endereco: dataParsed.data.endereco,
        clienteId: clienteId,
        usuarioId: usuarioId,
        criadoEm: date,
        atualizadoEm: date,
      },
    });

    return NextResponse.json(
      { sucesso: true, fale_conosco_config },
      { status: 201 }
    );
  } catch (err: any) {
    console.log(err?.message);
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

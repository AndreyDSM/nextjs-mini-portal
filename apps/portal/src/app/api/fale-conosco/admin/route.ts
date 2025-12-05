import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { z } from "zod";
import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { requireAdmin } from "@/src/core/auth/permissions";

const schema = z.object({
  email: z.string().email().trim(),
  telefones: z.array(
    z.object({
      numero: z
        .string()
        .regex(/^(\(?\d{2}\)?\s?)?(9?\d{4})-?\d{4}$/, "Telefone inválido"),
      tipo: z.enum(["CELULAR", "FIXO"]),
    })
  ).min(1),
  horarioAtendimento: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const adminUser = await requireAdmin();
    if (adminUser instanceof NextResponse) return adminUser;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const body = await req.json();
    const parsed = await schema.safeParseAsync(body);

    if (!parsed.success) {
      return NextResponse.json(
        { sucesso: false, erro: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const user = await getUserFromRequest();

    // cria ou atualiza configuração
    const config = await prisma.faleConoscoConfig.upsert({
      where: { clienteId },
      create: {
        clienteId,
        usuarioId: user!.usuarioId,
        email: parsed.data.email,
        horarioAtendimento: parsed.data.horarioAtendimento ?? null,
      },
      update: {
        email: parsed.data.email,
        horarioAtendimento: parsed.data.horarioAtendimento ?? null,
        usuarioId: user!.usuarioId,
        atualizadoEm: new Date(),
      },
    });

    // apaga telefones antigos
    await prisma.telefone.deleteMany({
      where: { faleConoscoConfigId: config.id },
    });

    // cria telefones novos
    await prisma.telefone.createMany({
      data: parsed.data.telefones.map((t) => ({
        numero: t.numero,
        tipo: t.tipo,
        faleConoscoConfigId: config.id,
      })),
    });

    return NextResponse.json(
      { sucesso: true, config },
      { status: 201 }
    );
  } catch (err: any) {
    console.log(err);
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

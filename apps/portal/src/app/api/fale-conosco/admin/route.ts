// src/app/api/fale-conosco/admin/route.ts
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

/* =========================
   📌 GET – retorna dados existentes
========================= */
export async function GET(req: NextRequest) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;

  const existente = await prisma.faleConoscoConfig.findUnique({
    where: { clienteId: tenant.clienteId },
    include: { telefones: true },
  });

  return NextResponse.json({ sucesso: true, config: existente }, { status: 200 });
}

/* =========================
   📌 POST – cria configuração (1ª vez)
========================= */
export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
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

    const existente = await prisma.faleConoscoConfig.findUnique({
      where: { clienteId },
    });

    if (existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Configuração já existe. Use PUT para editar." },
        { status: 400 }
      );
    }

    const user = await getUserFromRequest();

    const config = await prisma.faleConoscoConfig.create({
      data: {
        clienteId,
        usuarioId: user!.usuarioId,
        email: parsed.data.email,
        horarioAtendimento: parsed.data.horarioAtendimento ?? null,
      },
    });

    await prisma.telefone.createMany({
      data: parsed.data.telefones.map((t) => ({
        numero: t.numero,
        tipo: t.tipo,
        faleConoscoConfigId: config.id,
      })),
    });

    return NextResponse.json({ sucesso: true, config }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

/* =========================
   📌 PUT – atualiza configuração existente
========================= */
export async function PUT(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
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

    const existente = await prisma.faleConoscoConfig.findUnique({
      where: { clienteId },
    });

    if (!existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Nenhuma configuração encontrada para editar." },
        { status: 404 }
      );
    }

    const updated = await prisma.faleConoscoConfig.update({
      where: { clienteId },
      data: {
        email: parsed.data.email,
        horarioAtendimento: parsed.data.horarioAtendimento ?? null,
      },
    });

    // Remove telefones antigos e recria
    await prisma.telefone.deleteMany({
      where: { faleConoscoConfigId: existente.id },
    });

    await prisma.telefone.createMany({
      data: parsed.data.telefones.map((t) => ({
        numero: t.numero,
        tipo: t.tipo,
        faleConoscoConfigId: existente.id,
      })),
    });

    return NextResponse.json({ sucesso: true, config: updated }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

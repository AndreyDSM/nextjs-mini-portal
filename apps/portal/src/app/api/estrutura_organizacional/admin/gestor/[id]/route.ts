import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schemaUpdate = z.object({
  nome: z.string().optional(),
  cargo: z.string().optional(),
  email: z.string().email().optional(),
  telefone: z.string().optional(),
  fotoUrl: z.string().optional(),
  inicioGestao: z.string().optional(),
  fimGestao: z.string().optional(),
});

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const { id } = await context.params;

    const gestor = await prisma.organizacionalGestor.findFirst({
      where: {
        id,
        clienteId,
        ativo: true,
        excluidoEm: null,
      }
    });

    if (!gestor) {
      return NextResponse.json(
        { sucesso: false, erro: "GESTOR_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, gestor });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const usuarioId = admin.usuarioId;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { id } = await context.params;
    const body = schemaUpdate.parse(await req.json());

    const gestor = await prisma.organizacionalGestor.update({
      where: { id },
      data: {
        usuarioId,
        nome: body.nome,
        cargo: body.cargo,
        email: body.email,
        telefone: body.telefone,
        fotoUrl: body.fotoUrl,
        inicioGestao: body.inicioGestao ? new Date(body.inicioGestao) : undefined,
        fimGestao: body.fimGestao ? new Date(body.fimGestao) : undefined,
      },
    });

    return NextResponse.json({ sucesso: true, gestor });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { id } = await context.params;

    await prisma.organizacionalGestor.update({
      where: { id },
      data: {
        ativo: false,
        excluidoEm: new Date(),
      }
    })

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

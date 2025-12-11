import { NextRequest, NextResponse } from "next/server";
import prisma, { PerfilUsuario } from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schemaCriar = z.object({
  nome: z.string().min(3),
  cargo: z.string().min(3),
  email: z.string().email().optional(),
  telefone: z.string().optional(),
  fotoUrl: z.string().optional(),
  inicioGestao: z.string().optional(),
  fimGestao: z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const gestores = await prisma.organizacionalGestor.findMany({
      where: {
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      orderBy: { nome: "asc" },
    });

    return NextResponse.json({ sucesso: true, gestores });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const usuarioId = admin.usuarioId;
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const body = schemaCriar.parse(await req.json());

    const gestor = await prisma.organizacionalGestor.create({
      data: {
        clienteId,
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

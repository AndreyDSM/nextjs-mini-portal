import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { uploadFile } from "@/core/storage/uploadFile";
import { validateFile, allowedImageTypes } from "@/core/storage/fileValidation";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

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
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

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


    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId, usuarioId } = tenant;
    const { id } = await context.params;

    const form = await req.formData();

    const nome = form.get("nome")?.toString();
    const cargo = form.get("cargo")?.toString();
    const email = form.get("email")?.toString() || null;
    const telefone = form.get("telefone")?.toString() || null;
    const inicioGestao = form.get("inicioGestao")?.toString();
    const fimGestao = form.get("fimGestao")?.toString();

    const foto = form.get("foto") as File | null;
    let fotoUrl = form.get("fotoUrl")?.toString() || null;

    if (foto && foto.size > 0) {
      validateFile(foto, 5, allowedImageTypes);

      const uploaded = await uploadFile({
        file: foto,
        bucket: process.env.MAGALU_PUBLIC_BUCKET!,
        folder: `gestores/${clienteId}`,
      });

      fotoUrl = uploaded.url;
    }

    const cargoId = form.get("cargoId")?.toString();


    const gestor = await prisma.organizacionalGestor.update({
      where: { id },
      data: {
        usuarioId,
        nome: nome || undefined,
        cargoId,
        email,
        telefone,
        fotoUrl,
        inicioGestao: inicioGestao ? new Date(inicioGestao) : undefined,
        fimGestao: fimGestao ? new Date(fimGestao) : undefined,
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

    const tenant = await requireTenantAdmin(req);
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

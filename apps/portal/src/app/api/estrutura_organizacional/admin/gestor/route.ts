import { NextRequest, NextResponse } from "next/server";
import prisma, { PerfilUsuario } from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { uploadFile } from "@/src/core/storage/uploadFile";
import { validateFile, allowedImageTypes } from "@/src/core/storage/fileValidation";


export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;

    const { searchParams } = new URL(req.url);

    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 10, 50);
    const skip = (page - 1) * limit;

    const where = {
      clienteId,
      ativo: true,
      excluidoEm: null,
    };

    const [total, gestores] = await Promise.all([
      prisma.organizacionalGestor.count({ where }),
      prisma.organizacionalGestor.findMany({
        where,
        orderBy: { nome: "asc" },
        skip,
        take: limit,
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: gestores,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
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

    const form = await req.formData();

    const nome = form.get("nome")?.toString();
    const cargo = form.get("cargo")?.toString();
    const email = form.get("email")?.toString() || null;
    const telefone = form.get("telefone")?.toString() || null;
    const inicioGestao = form.get("inicioGestao")?.toString();
    const fimGestao = form.get("fimGestao")?.toString();

    const foto = form.get("foto") as File | null;

    let fotoUrl = null;

    if (foto) {
      validateFile(foto, 5, allowedImageTypes);

      const uploaded = await uploadFile({
        file: foto,
        bucket: process.env.MAGALU_PUBLIC_BUCKET!,
        folder: `gestores/${clienteId}`,
      });

      fotoUrl = uploaded.url;
    }

    const gestor = await prisma.organizacionalGestor.create({
      data: {
        clienteId,
        usuarioId,
        nome: nome!,
        cargo: cargo!,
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
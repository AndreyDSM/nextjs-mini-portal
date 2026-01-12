import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { uploadFile } from "@/core/storage/uploadFile";
import { validateFile, allowedImageTypes } from "@/core/storage/fileValidation";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";


export async function GET(req: NextRequest) {
  try {

    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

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
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 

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

    const cargoId = form.get("cargoId")?.toString();
      if (!cargoId) throw new Error("cargoId é obrigatório");

    const gestor = await prisma.organizacionalGestor.create({
      data: {
        clienteId,
        usuarioId,
        nome: nome!,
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
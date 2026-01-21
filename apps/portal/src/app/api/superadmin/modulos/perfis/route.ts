import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireSuperAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { Prisma } from "@prisma/client";

/**
 * ============================
 * Schema de validação
 * ============================
 */
const schema = z.object({
  moduloCodigo: z.string().min(2),
  codigo: z.string().min(2),
  nome: z.string().min(2),
  descricao: z.string().optional(),
});

/**
 * ============================
 * POST - Criar perfil de módulo
 * ============================
 */
export async function POST(req: NextRequest) {
  try {
    // 🔐 Apenas SUPERADMIN
    const auth = await requireSuperAdmin();
    if (auth instanceof NextResponse) return auth;

    const body = schema.parse(await req.json());

    // 1️⃣ Buscar módulo
    const modulo = await prisma.modulo.findUnique({
      where: { codigo: body.moduloCodigo },
    });

    if (!modulo) {
      return NextResponse.json(
        { sucesso: false, erro: "MODULO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    // 2️⃣ Criar perfil do módulo
    const perfil = await prisma.moduloPerfil.create({
      data: {
        moduloId: modulo.id,
        codigo: body.codigo,
        nome: body.nome,
        descricao: body.descricao,
      },
    });

    return NextResponse.json(
      { sucesso: true, perfil },
      { status: 201 }
    );
  } catch (err: any) {
    // 🔁 Tratamento de duplicidade
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2002") {
        return NextResponse.json(
          {
            sucesso: false,
            erro: "PERFIL_JA_EXISTE_NO_MODULO",
          },
          { status: 400 }
        );
      }
    }

    if (err?.issues) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "VALIDACAO",
          issues: err.issues,
        },
        { status: 400 }
      );
    }

    console.error("Erro ao criar modulo_perfil:", err);

    return NextResponse.json(
      { sucesso: false, erro: "ERRO_INTERNO" },
      { status: 500 }
    );
  }
}

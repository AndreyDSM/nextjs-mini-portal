import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";

/**
 * ================================
 * GET - LISTAR LOCAIS DE ESTOQUE
 * ================================
 */
export async function GET(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { searchParams } = new URL(req.url);

    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 10, 50);
    const skip = (page - 1) * limit;
    const search = searchParams.get("search");

    const where: any = {
      clienteId,
      ativo: true,
      excluidoEm: null,
      ...(search && {
        nome: { contains: search, mode: "insensitive" },
      }),
    };

    const [total, locais] = await Promise.all([
      prisma.almoxarifadoLocal.count({ where }),
      prisma.almoxarifadoLocal.findMany({
        where,
        orderBy: { nome: "asc" },
        skip,
        take: limit,
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: locais,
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

/**
 * ============================
 * POST - CRIAR LOCAL
 * ============================
 */
const createSchema = z.object({
  nome: z.string().min(1),
  descricao: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const body = createSchema.parse(await req.json());

    const local = await prisma.almoxarifadoLocal.create({
      data: {
        clienteId,
        nome: body.nome,
        descricao: body.descricao,
      },
    });

    return NextResponse.json({ sucesso: true, local });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 400 }
    );
  }
}

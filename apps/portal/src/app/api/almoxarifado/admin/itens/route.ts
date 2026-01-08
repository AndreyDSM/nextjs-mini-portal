import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";

/**
 * =================================
 * GET - LISTAR ITENS DO ALMOXARIFADO
 * =================================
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
    const categoriaId = searchParams.get("categoriaId");

    const where: any = {
      clienteId,
      ativo: true,
      excluidoEm: null,
      ...(categoriaId && { categoriaId }),
      ...(search && {
        OR: [
          { nome: { contains: search, mode: "insensitive" } },
          { codigo: { contains: search, mode: "insensitive" } },
        ],
      }),
    };

    const [total, itens] = await Promise.all([
      prisma.almoxarifadoItem.count({ where }),
      prisma.almoxarifadoItem.findMany({
        where,
        include: {
          categoria: true,
        },
        orderBy: { nome: "asc" },
        skip,
        take: limit,
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: itens,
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
 * POST - CRIAR ITEM
 * ============================
 */
const createSchema = z.object({
  categoriaId: z.string().uuid(),
  codigo: z.string().min(1),
  nome: z.string().min(1),
  unidadeMedida: z.string().min(1),
  estoqueMinimo: z.number().int().optional(),
  descricao: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const body = createSchema.parse(await req.json());

    const item = await prisma.almoxarifadoItem.create({
      data: {
        clienteId,
        categoriaId: body.categoriaId,
        codigo: body.codigo,
        nome: body.nome,
        unidadeMedida: body.unidadeMedida,
        estoqueMinimo: body.estoqueMinimo,
        descricao: body.descricao,
      },
    });

    return NextResponse.json({ sucesso: true, item });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 400 }
    );
  }
}

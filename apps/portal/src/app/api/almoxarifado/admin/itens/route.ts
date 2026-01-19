import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { z } from "zod";
import { Prisma, UnidadeMedida} from "@prisma/client";
import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES, MODULE_PERMISSIONS } from "@/core/auth/perfisAcesso";

/**
 * =================================
 * GET - LISTAR ITENS DO ALMOXARIFADO
 * =================================
 */
export async function GET(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_E_USUARIO,
      modulo: "ALMOXARIFADO",
      moduloPerfis: MODULE_PERMISSIONS.ALMOXARIFADO.CONSULTAR,
    });

    if (auth instanceof NextResponse) return auth;

    const { clienteId } = auth;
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
  unidadeMedida: z.nativeEnum(UnidadeMedida),
  estoqueMinimo: z.number().int().optional(),
  descricao: z.string().optional(),
});


export async function POST(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const body = createSchema.parse(await req.json());


    const categoria = await prisma.almoxarifadoCategoria.findFirst({
      where: {
        id: body.categoriaId,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
    });

    if (!categoria) {
      return NextResponse.json(
        { sucesso: false, erro: "CATEGORIA_INVALIDA" },
        { status: 400 }
      );
    }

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
    /**
     * 🔴 Código duplicado por cliente
     */
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2002") {
        return NextResponse.json(
          { sucesso: false, erro: "CODIGO_DE_ITEM_JA_EXISTENTE" },
          { status: 400 }
        );
      }
    }

    return NextResponse.json(
      { sucesso: false, erro: "ERRO_AO_CRIAR_ITEM" },
      { status: 500 }
    );
  }
}
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { z } from "zod";
import { GLOBAL_ROLES, MODULE_PERMISSIONS } from "@/core/auth/perfisAcesso";
import { Prisma, UnidadeMedida, TipoMaterial} from "@prisma/client";
import { guard } from "@/core/auth/guards";

/**
 * ============================
 * GET - DETALHE DO ITEM
 * ============================
 */
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_E_USUARIO,
      modulo: "ALMOXARIFADO",
      moduloPerfis: MODULE_PERMISSIONS.ALMOXARIFADO.OPERAR,
    });

    if (auth instanceof NextResponse) return auth;

    const { clienteId } = auth;
    const { id } = await context.params;

    const item = await prisma.almoxarifadoItem.findFirst({
      where: {
        id,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      include: {
        categoria: true,
      },
    });

    if (!item) {
      return NextResponse.json(
        { sucesso: false, erro: "ITEM_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, item });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

/**
 * ============================
 * PUT - ATUALIZAR ITEM
 * ============================
 */
const updateSchema = z.object({
  categoriaId: z.string().uuid().optional(),
  codigo: z.string().optional(),
  nome: z.string().optional(),
  unidadeMedida: z.enum(["UN", "KG", "L", "CX", "PCT", "M"]).optional(),
  tipoMaterial: z.nativeEnum(TipoMaterial),
  estoqueMinimo: z.number().int().optional(),
  descricao: z.string().optional(),
});

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_E_USUARIO,
      modulo: "ALMOXARIFADO",
      moduloPerfis: MODULE_PERMISSIONS.ALMOXARIFADO.APROVAR,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { id } = await context.params;
    const body = updateSchema.parse(await req.json());

    const item = await prisma.almoxarifadoItem.update({
      where: {
        id,
        clienteId,
      },
      data: {
        ...(body.categoriaId && { categoriaId: body.categoriaId }),
        ...(body.codigo && { codigo: body.codigo }),
        ...(body.nome && { nome: body.nome }),
        ...(body.tipoMaterial && { tipoMaterial: body.tipoMaterial }), 
        ...(body.unidadeMedida && { unidadeMedida: body.unidadeMedida }),
        ...(body.estoqueMinimo !== undefined && {
          estoqueMinimo: body.estoqueMinimo,
        }),
        ...(body.descricao && { descricao: body.descricao }),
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


/**
 * ============================
 * DELETE - SOFT DELETE
 * ============================
 */
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_E_USUARIO,
      modulo: "ALMOXARIFADO",
      moduloPerfis: MODULE_PERMISSIONS.ALMOXARIFADO.APROVAR,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { id } = await context.params;

    const result = await prisma.almoxarifadoItem.updateMany({
      where: {
        id,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      data: {
        ativo: false,
        excluidoEm: new Date(),
      },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "ITEM_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

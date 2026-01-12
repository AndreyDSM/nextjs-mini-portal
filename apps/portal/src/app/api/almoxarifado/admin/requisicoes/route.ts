import { NextRequest, NextResponse } from "next/server";
import { prisma, AlmoxarifadoStatusRequisicao } from "@brportais/prisma";
import { z } from "zod";
import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES, MODULE_PERMISSIONS } from "@/core/auth/perfisAcesso";

/**
 * ============================
 * GET - LISTAR REQUISIÇÕES
 * ============================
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

    const status = searchParams.get("status");
    const orgaoId = searchParams.get("orgaoId");

    const where: any = {
      clienteId,
      ...(status && { status }),
      ...(orgaoId && { orgaoId }),
    };

    const [total, data] = await Promise.all([
      prisma.almoxarifadoRequisicao.count({ where }),
      prisma.almoxarifadoRequisicao.findMany({
        where,
        include: {
          orgao: true,
          itens: {
            include: {
              item: true,
            },
          },
        },
        orderBy: { criadoEm: "desc" },
        skip,
        take: limit,
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data,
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
 * POST - CRIAR REQUISIÇÃO
 * ============================
 */
const createSchema = z.object({
  orgaoId: z.string().uuid(),
  observacao: z.string().optional(),
  itens: z.array(
    z.object({
      itemId: z.string().uuid(),
      localId: z.string().uuid(),
      quantidade: z.number().int().positive(),
    })
  ).min(1),
});

export async function POST(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_E_USUARIO,
      modulo: "ALMOXARIFADO",
      moduloPerfis: MODULE_PERMISSIONS.ALMOXARIFADO.CONSULTAR,
    });

    if (auth instanceof NextResponse) return auth;

    const { clienteId } = auth;
    const body = createSchema.parse(await req.json());

    const requisicao = await prisma.almoxarifadoRequisicao.create({
      data: {
        clienteId,
        orgaoId: body.orgaoId,
        observacao: body.observacao,
        status: AlmoxarifadoStatusRequisicao.PENDENTE,
        itens: {
          create: body.itens.map((i) => ({
            clienteId,
            itemId: i.itemId,
            localId: i.localId,

            quantidadeSolicitada: i.quantidade,
            quantidadeAtendida: 0,
          })),
        },
      },
      include: {
        itens: true,
      },
    });

    return NextResponse.json({ sucesso: true, requisicao });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 400 }
    );
  }
}

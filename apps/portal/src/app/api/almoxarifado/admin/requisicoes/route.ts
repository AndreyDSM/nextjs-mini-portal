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

    const { clienteId, usuarioId, perfil } = auth;
    const { searchParams } = new URL(req.url);

    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 10, 50);
    const skip = (page - 1) * limit;

    const status = searchParams.get("status");
    const orgaoId = searchParams.get("orgaoId");

    /**
     * 📌 WHERE base
     */
    const where: any = {
      clienteId,
      ...(status && { status }),
      ...(orgaoId && { orgaoId }),
    };

    /**
     * 🔐 Se for USUARIO, verificar perfil no módulo
     */
    if (perfil === "USUARIO") {
      const moduloPerfil = await prisma.usuarioModuloPerfil.findFirst({
        where: {
          usuarioId,
          modulo: {
            codigo: "ALMOXARIFADO",
          },
        },
        select: {
          perfil: {
            select: {
              codigo: true,
            },
          },
        },
      });

      /**
       * 🔒 SOLICITANTE só vê as próprias requisições
       */
      if (moduloPerfil?.perfil.codigo === "SOLICITANTE") {
        where.usuarioId = usuarioId;
      }
    }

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
  observacao: z.string().optional(),
  itens: z.array(
    z.object({
      itemId: z.string().uuid(),
      quantidade: z.number().int().positive(),
    })
  ).min(1),
});


export async function POST(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_E_USUARIO,
      modulo: "ALMOXARIFADO",
      moduloPerfis: ["SOLICITANTE"],
    });

    if (auth instanceof NextResponse) return auth;

    const body = createSchema.parse(await req.json());

    // 🔐 buscar órgão vinculado ao usuário
    const usuarioOrgao = await prisma.usuarioOrgao.findFirst({
      where: {
        usuarioId: auth.usuarioId,
        clienteId: auth.clienteId,
      },
    });

    if (!usuarioOrgao) {
      return NextResponse.json(
        { sucesso: false, erro: "USUARIO_SEM_ORGAO_VINCULADO" },
        { status: 400 }
      );
    }

    const requisicao = await prisma.almoxarifadoRequisicao.create({
      data: {
        clienteId: auth.clienteId,
        orgaoId: usuarioOrgao.orgaoId,
        usuarioId: auth.usuarioId,
        status: AlmoxarifadoStatusRequisicao.PENDENTE,
        observacao: body.observacao,
        itens: {
          create: body.itens.map((i) => ({
            clienteId: auth.clienteId,
            itemId: i.itemId,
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

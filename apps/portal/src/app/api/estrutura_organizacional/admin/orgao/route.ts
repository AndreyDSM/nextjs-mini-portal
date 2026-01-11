import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { z } from "zod";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { normalizeTelefone } from "@/core/utils/utils";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

/**
 * =====================================================
 * SCHEMA
 * =====================================================
 */
const schemaCriarOrgao = z.object({
  nome: z.string().min(3),
  sigla: z.string().optional().or(z.literal("")),
  descricao: z.string().optional(),
  competencias: z.string().optional(),
  baseLegal: z.string().optional(),
  tipo: z.enum([
    "PREFEITURA",
    "SECRETARIA",
    "CAMARA",
    "FUNDO",
    "AUTARQUIA",
    "DEPARTAMENTO",
    "SETOR",
  ]),
  orgaoPaiId: z.string().uuid().nullable().optional(),

  enderecos: z
    .array(
      z.object({
        logradouro: z.string().min(3),
        numero: z.string().optional(),
        complemento: z.string().optional(),
        bairro: z.string().min(2),
        cidade: z.string().min(2),
        estado: z.string().min(2),
        cep: z.string().optional(),
      })
    )
    .optional(),

  telefones: z
    .array(
      z.object({
        telefone: z.string().min(8),
        tipo: z.string().optional(),
      })
    )
    .optional(),
});

/**
 * =====================================================
 * GET — LISTAR ÓRGÃOS
 * =====================================================
 */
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

    const [total, orgaos] = await Promise.all([
      prisma.orgao.count({ where }),

      prisma.orgao.findMany({
        where,
        include: {
          gestorAtual: true,
          subOrgaos: {
            where: {
              ativo: true,
              excluidoEm: null,
            },
          },
          telefones: {
            where: {
              ativo: true,
              excluidoEm: null,
            },
          },
        },
        orderBy: { nome: "asc" },
        skip,
        take: limit,
      }),
    ]);

    /**
     * 🔹 Carrega endereços (modelo polimórfico)
     */
    const orgaosComEnderecos = await Promise.all(
      orgaos.map(async (orgao) => {
        const enderecos = await prisma.endereco.findMany({
          where: {
            entidadeTipo: "ORGAO",
            entidadeId: orgao.id,
            ativo: true,
            excluidoEm: null,
          },
        });

        return {
          ...orgao,
          enderecos,
        };
      })
    );

    return NextResponse.json({
      sucesso: true,
      data: orgaosComEnderecos,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { sucesso: false, erro: "Erro ao listar órgãos" },
      { status: 500 }
    );
  }
}

/**
 * =====================================================
 * POST — CRIAR ÓRGÃO
 * =====================================================
 */
export async function POST(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 
    const body = schemaCriarOrgao.parse(await req.json());

    const orgao = await prisma.$transaction(async (tx) => {
      /**
       * 🔹 Cria órgão
       */
      const novoOrgao = await tx.orgao.create({
        data: {
          clienteId,
          usuarioId,
          nome: body.nome.trim(),
          sigla: body.sigla?.trim() || null,
          descricao: body.descricao,
          competencias: body.competencias,
          baseLegal: body.baseLegal,
          tipo: body.tipo,
          orgaoPaiId: body.orgaoPaiId ?? null,
        },
      });

      /**
       * 🔹 Endereços (polimórfico)
       */
      if (body.enderecos?.length) {
        await tx.endereco.createMany({
          data: body.enderecos.map((end) => ({
            entidadeTipo: "ORGAO",
            entidadeId: novoOrgao.id,

            logradouro: end.logradouro,
            numero: end.numero ?? null,
            complemento: end.complemento ?? null,
            bairro: end.bairro,
            cidade: end.cidade,
            estado: end.estado,
            cep: end.cep ?? null,
          })),
        });
      }

      /**
       * 🔹 Telefones
       */
      if (body.telefones?.length) {
        await tx.organizacionalTelefone.createMany({
          data: body.telefones.map((tel) => ({
            clienteId,
            usuarioId,
            orgaoId: novoOrgao.id,
            telefone: normalizeTelefone(tel.telefone),
            tipo: tel.tipo,
          })),
        });
      }

      return novoOrgao;
    });

    return NextResponse.json({ sucesso: true, data: orgao });
  } catch (err: any) {
    console.error(err);

    if (err.name === "ZodError") {
      return NextResponse.json(
        { sucesso: false, erro: err.errors[0].message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { sucesso: false, erro: "Erro ao criar órgão" },
      { status: 500 }
    );
  }
}

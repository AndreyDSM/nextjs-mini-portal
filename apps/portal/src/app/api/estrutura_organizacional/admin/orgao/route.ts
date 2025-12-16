import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { z } from "zod";
import { normalizeTelefone } from "@/src/core/utils/utils";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";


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
        referencia: z.string().optional(),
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

    const [total, orgaos] = await Promise.all([
      prisma.organizacionalOrgao.count({ where }),

      prisma.organizacionalOrgao.findMany({
        where,
        include: {
          gestorAtual: true,
          subOrgaos: {
            where: {
              ativo: true,
              excluidoEm: null,
            },
          },
          enderecos: true,
          telefones: true, 
        },
        orderBy: {
          nome: "asc",
        },
        skip,
        take: limit,
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: orgaos,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        sucesso: false,
        erro: "Erro ao listar órgãos",
      },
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
    const body = await req.json();
    const data = schemaCriarOrgao.parse(body);

    const result = await prisma.$transaction(async (tx) => {
      const orgao = await tx.organizacionalOrgao.create({
        data: {
          clienteId,
          usuarioId,
          nome: data.nome.trim(),
          sigla: data.sigla?.trim() || null,
          descricao: data.descricao,
          competencias: data.competencias,
          baseLegal: data.baseLegal,
          tipo: data.tipo,
          orgaoPaiId: data.orgaoPaiId ?? null,
        },
      });

      if (data.enderecos?.length) {
        await tx.organizacionalEndereco.createMany({
          data: data.enderecos.map((end) => ({
            clienteId,
            usuarioId,
            orgaoId: orgao.id,
            logradouro: end.logradouro,
            numero: end.numero,
            complemento: end.complemento,
            bairro: end.bairro,
            cidade: end.cidade,
            estado: end.estado,
            cep: end.cep,
            referencia: end.referencia,
          })),
        });
      }

      if (data.telefones?.length) {
        await tx.organizacionalTelefone.createMany({
          data: data.telefones.map((tel) => ({
            clienteId,
            usuarioId,
            orgaoId: orgao.id,
            telefone: normalizeTelefone(tel.telefone),
            tipo: tel.tipo,
          })),
        });
      }

      return orgao;
    });

    return NextResponse.json({ sucesso: true, data: result });
  } catch (err: any) {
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

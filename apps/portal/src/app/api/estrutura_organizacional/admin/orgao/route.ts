import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schemaCriar = z.object({
  nome: z.string().min(3),
  sigla: z.string().optional(),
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
  orgaoPaiId: z.string().nullable().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;

    const orgaos = await prisma.organizacionalOrgao.findMany({
      where: {
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      include: {
        gestorAtual: true,
        subOrgaos: true,
      },
      orderBy: { nome: "asc" },
    });

    return NextResponse.json({ sucesso: true, orgaos });
  } catch (err: any) {
    return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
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
      const data = schemaCriar.parse(body);
  
      const orgao = await prisma.organizacionalOrgao.create({
        data: {
          clienteId,
          usuarioId,
          nome: data.nome,
          sigla: data.sigla,
          descricao: data.descricao,
          competencias: data.competencias,
          baseLegal: data.baseLegal,
          tipo: data.tipo,
          orgaoPaiId: data.orgaoPaiId ?? null,
        },
      });
  
      return NextResponse.json({ sucesso: true, orgao });
    } catch (err: any) {
      return NextResponse.json({ sucesso: false, erro: err.message }, { status: 500 });
    }
  }
  

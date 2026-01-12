import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { requireTenantAdmin } from "@/core/auth/permissions";
import prisma from "@brportais/prisma";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";
import { pt } from "zod/locales";

z.config(pt());

export const CreateEmpenhoSchema = z.object({
  ano: z.number().int().min(2000),
  numeroEmpenho: z.string().min(1),
  descricao: z.string().min(3),
  valorEmpenhado: z.coerce.number().positive(),
  dataEmpenho: z.coerce.date(),
  credorId: z.string().uuid(),
  tipoEmpenho: z.string().min(3),
  fonteRecurso: z.string().optional(),
  unidadeGestora: z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    const { searchParams } = req.nextUrl;
    const pagina = Number(searchParams.get("pagina")) || 1;
    const limite = Number(searchParams.get("limite")) || 25;
    const skip = (pagina - 1) * limite;

    const [empenhos, total] = await prisma.$transaction([
      prisma.empenho.findMany({
        where: {
          clienteId,
          excluidoEm: null,
        },
        skip,
        take: limite,
        orderBy: { criadoEm: "desc" },
      }),
      prisma.empenho.count({
        where: {
          clienteId,
          excluidoEm: null,
        },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: empenhos,
      pagina,
      limite,
      total,
      totalPages: Math.ceil(total / limite),
    });
  } catch (err) {
    return NextResponse.json({ sucesso: false, erro: "ERRO_INESPERADO" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 

    const body = await req.json();
    const parsed = CreateEmpenhoSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { sucesso: false, erro: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const credor = await prisma.credor.findFirst({
      where: {
        id: data.credorId,
        clienteId,
        excluidoEm: null,
      },
    });

    if (!credor) {
      return NextResponse.json(
        { sucesso: false, erro: "Credor não encontrado ou inválido." },
        { status: 400 }
      );
    }

    const empenho = await prisma.empenho.create({
      data: {
        clienteId,
        usuarioId,
        ano: data.ano,
        numeroEmpenho: data.numeroEmpenho,
        descricao: data.descricao,
        valorEmpenhado: data.valorEmpenhado,
        saldoEmpenho: data.valorEmpenhado,
        dataEmpenho: data.dataEmpenho,
        credorId: data.credorId,
        tipoEmpenho: data.tipoEmpenho,
        fonteRecurso: data.fonteRecurso ?? null,
        unidadeGestora: data.unidadeGestora ?? null,
      },
    });

    return NextResponse.json({ sucesso: true, data: empenho }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "ERRO_INESPERADO";
    return NextResponse.json({ sucesso: false, erro: msg }, { status: 500 });
  }
}

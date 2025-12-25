// src/app/api/admin/licitacoes/processos/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function GET(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { searchParams } = new URL(req.url);

    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 10, 50);
    const skip = (page - 1) * limit;

    const where: any = {
      clienteId,
      ativo: true,
      excluidoEm: null,
    };

    if (searchParams.get("status")) {
      where.status = searchParams.get("status");
    }

    if (searchParams.get("ano")) {
      where.ano = Number(searchParams.get("ano"));
    }

    const [total, processos] = await Promise.all([
      prisma.licitacaoProcesso.count({ where }),
      prisma.licitacaoProcesso.findMany({
        where,
        orderBy: { criadoEm: "desc" },
        skip,
        take: limit,
        include: {
          orgao: true,
        },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: processos,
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

export async function POST(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId, usuarioId } = tenant;
    const body = await req.json();

    const {
      orgaoId,
      numeroProcesso,
      ano,
      objeto,
      modalidade,
      criterioJulgamento,
      valorEstimado,
      dataAbertura,
    } = body;

    if (!orgaoId || !numeroProcesso || !ano || !objeto) {
      return NextResponse.json(
        { sucesso: false, erro: "Campos obrigatórios não informados" },
        { status: 400 }
      );
    }

    const existente = await prisma.licitacaoProcesso.findFirst({
      where: {
        clienteId,
        numeroProcesso,
        ano,
        ativo: true,
      },
    });

    if (existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Processo já cadastrado para este ano" },
        { status: 409 }
      );
    }

    const processo = await prisma.licitacaoProcesso.create({
      data: {
        clienteId,
        usuarioId,
        orgaoId,
        numeroProcesso,
        ano,
        objeto,
        modalidade,
        criterioJulgamento,
        valorEstimado,
        dataAbertura: new Date(dataAbertura),
        status: "RASCUNHO",
      },
    });

    return NextResponse.json({
      sucesso: true,
      data: processo,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

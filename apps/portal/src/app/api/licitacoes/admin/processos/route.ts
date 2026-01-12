// src/app/api/admin/licitacoes/processos/route.ts
import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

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
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 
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

    if (!orgaoId) {
      return NextResponse.json(
        { sucesso: false, erro: "Órgão e CNPJ são obrigatórios." },
        { status: 400 }
      );
    }

    const orgao = await prisma.orgao.findFirst({
      where: {
        id: orgaoId,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      select: {
        id: true,
        nome: true,
      },
    });

    if (!orgao) {
      return NextResponse.json(
        { sucesso: false, erro: "Órgão não encontrado." },
        { status: 404 }
      );
    }

    const existente = await prisma.licitacaoProcesso.findFirst({
      where: {
        clienteId,
        numeroProcesso,
        ano,
      },
    });

    if (existente) {
      if (existente.excluidoEm) {
        return NextResponse.json(
          {
            sucesso: false,
            erro: "Processo já existe e está excluído. Utilize a restauração.",
            processoId: existente.id,
          },
          { status: 409 }
        );
      }

      return NextResponse.json(
        { sucesso: false, erro: "Processo já cadastrado para este ano." },
        { status: 409 }
      );
    }

    const cliente = await prisma.cliente.findFirst({
      where: {
        id: clienteId,
        ativo: true,
      },
      select: {
        cnpj: true,
        nome: true,
      },
    });

    if (!cliente?.cnpj) {
      return NextResponse.json(
        { sucesso: false, erro: "CNPJ do órgão principal não configurado." },
        { status: 400 }
      );
    }

    if (!valorEstimado || Number(valorEstimado) <= 0) {
      return NextResponse.json(
        { sucesso: false, erro: "O valor estimado deve ser maior que zero." },
        { status: 400 }
      );
    }

    const dataAberturaDate = new Date(dataAbertura);
    const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);
    dataAberturaDate.setHours(0, 0, 0, 0);

    if (dataAberturaDate > hoje) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "A data de abertura não pode ser posterior à data atual.",
        },
        { status: 400 }
      );
    }

    const inicioAnoProcesso = new Date(ano, 0, 1);

    if (dataAberturaDate < inicioAnoProcesso) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: `A data de abertura deve estar dentro do ano do processo (${ano}).`,
        },
        { status: 400 }
      );
    }



    const processo = await prisma.licitacaoProcesso.create({
      data: {
        clienteId,
        usuarioId,

        orgaoId: orgao.id,
        orgaoNome: orgao.nome,
        orgaoCnpj: cliente.cnpj,

        numeroProcesso,
        ano,
        objeto,
        modalidade,
        criterioJulgamento,
        valorEstimado,
        dataAbertura: dataAberturaDate,

        status: "RASCUNHO",
      },
    });


    return NextResponse.json(
      { sucesso: true, data: processo },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Erro ao criar processo:", err);

    return NextResponse.json(
      { sucesso: false, erro: "Erro inesperado ao criar processo." },
      { status: 500 }
    );
  }
}

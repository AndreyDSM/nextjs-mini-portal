// src/app/api/admin/contratos/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function POST(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId, usuarioId } = tenant;
    const body = await req.json();

    const {
      processoId,
      fornecedorId,
      numeroContrato,
      fornecedorNome,
      fornecedorDocumento,
      valor,
      dataAssinatura,
      inicioVigencia,
      fimVigencia,
    } = body;

    if (!processoId || !numeroContrato || !valor || !dataAssinatura || !inicioVigencia) {
      return NextResponse.json(
        { sucesso: false, erro: "Campos obrigatórios não informados." },
        { status: 400 }
      );
    }

    const contrato = await prisma.contratoPNCP.create({
      data: {
        clienteId,
        usuarioId,
        processoId,
        fornecedorId: fornecedorId ?? null,
        numeroContrato,
        fornecedorNome,
        fornecedorDocumento,
        valor,
        dataAssinatura: new Date(dataAssinatura),
        inicioVigencia: new Date(inicioVigencia),
        fimVigencia: fimVigencia ? new Date(fimVigencia) : null,
        publicadoPNCP: false,
      },
    });

    return NextResponse.json(
      { sucesso: true, data: contrato },
      { status: 201 }
    );
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { sucesso: false, erro: "Erro ao criar contrato." },
      { status: 500 }
    );
  }
}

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
  
      if (searchParams.get("processoId")) {
        where.processoId = searchParams.get("processoId");
      }
  
      const [total, contratos] = await Promise.all([
        prisma.contratoPNCP.count({ where }),
        prisma.contratoPNCP.findMany({
          where,
          orderBy: { criadoEm: "desc" },
          skip,
          take: limit,
          include: {
            processo: true,
            fornecedor: true,
          },
        }),
      ]);
  
      return NextResponse.json({
        sucesso: true,
        data: contratos,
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
  
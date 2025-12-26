// src/app/api/licitacoes/admin/processos/[id]/atas/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId, usuarioId } = tenant;
    const { id: processoId } = await context.params;

    const body = await req.json();
    const { numeroAta, dataAssinatura, validadeAte } = body;

    if (!numeroAta || !dataAssinatura || !validadeAte) {
      return NextResponse.json(
        { sucesso: false, erro: "Campos obrigatórios não informados." },
        { status: 400 }
      );
    }

    const ata = await prisma.licitacaoAtaSRP.create({
      data: {
        clienteId,
        usuarioId,
        processoId,
        numeroAta,
        dataAssinatura: new Date(dataAssinatura),
        validadeAte: new Date(validadeAte),
      },
    });

    return NextResponse.json(
      { sucesso: true, data: ata },
      { status: 201 }
    );
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { sucesso: false, erro: "Erro ao criar ata SRP." },
      { status: 500 }
    );
  }
}

export async function GET(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) {
    try {
      const tenant = await requireTenantAdmin(req);
      if (tenant instanceof NextResponse) return tenant;
  
      const { clienteId } = tenant;
      const { id: processoId } = await context.params;
  
      const atas = await prisma.licitacaoAtaSRP.findMany({
        where: {
          processoId,
          clienteId,
        },
        orderBy: { criadoEm: "desc" },
      });
  
      return NextResponse.json({
        sucesso: true,
        data: atas,
      });
    } catch (err: any) {
      return NextResponse.json(
        { sucesso: false, erro: err.message },
        { status: 500 }
      );
    }
  }
  
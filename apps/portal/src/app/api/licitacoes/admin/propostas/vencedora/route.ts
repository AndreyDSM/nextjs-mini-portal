import { requireTenantAdmin } from "@/src/core/auth/permissions";
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";

export async function GET(req: NextRequest) {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;
  
    const { searchParams } = new URL(req.url);
    const processoId = searchParams.get("processoId");
  
    if (!processoId) {
      return NextResponse.json(
        { sucesso: false, erro: "processoId obrigatório" },
        { status: 400 }
      );
    }
  
    const proposta = await prisma.licitacaoProposta.findFirst({
      where: {
        processoId,
        situacao: "VENCEDORA",
      },
      include: {
        participante: true,
        item: true,
        lote: true,
      },
    });
  
    return NextResponse.json({
      sucesso: true,
      data: proposta, // pode ser null
    });
  }
  
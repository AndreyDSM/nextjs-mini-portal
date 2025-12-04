import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function GET(req: NextRequest) {
  try {
    // 🔹 Multi-tenant seguro
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    if (!clienteId) {
      return NextResponse.json(
        {
          sucesso: false,
          mensagem: "Id do client não localizado.",
        },
        {
          status: 404,
        }
      );
    }

    const fale_conosco_config = await prisma.faleConoscoConfig.findFirst({
      where: {
        clienteId: clienteId,
      },
    });

    if (!fale_conosco_config) {
      return NextResponse.json(
        {
          sucesso: false,
          mensagem:
            "Configuração de fale conosco não encontrada para esse cliente.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, fale_conosco_config });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

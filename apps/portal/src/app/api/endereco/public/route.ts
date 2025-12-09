import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function GET(req: NextRequest) {
  try {
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;

    const endereco = await prisma.enderecoOrgao.findUnique({
      where: { clienteId },
      select: {
        logradouro: true,
        numero: true,
        complemento: true,
        bairro: true,
        cidade: true,
        estado: true,
        cep: true,
        atualizadoEm: true
      }
    });

    return NextResponse.json(
      { sucesso: true, endereco },
      { status: 200 }
    );
  } catch (err: any) {
    console.log("ERRO PUBLIC ENDERECO:", err);
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

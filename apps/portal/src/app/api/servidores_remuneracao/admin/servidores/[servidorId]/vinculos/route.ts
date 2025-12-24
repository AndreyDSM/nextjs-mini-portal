import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function POST(req: NextRequest) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const url = new URL(req.url);
    const pathParts = url.pathname.split("/");
    const servidorId = pathParts[pathParts.length - 2]; 

    if (!servidorId) {
      return NextResponse.json(
        { sucesso: false, erro: "SERVIDOR_ID_NAO_INFORMADO" },
        { status: 400 }
      );
    }

    const { clienteId, usuarioId } = tenant;
    const { cargoId, orgaoId, tipoVinculo, inicio } = await req.json();

    if (!cargoId || !orgaoId || !tipoVinculo || !inicio) {
      return NextResponse.json(
        { sucesso: false, erro: "DADOS_OBRIGATORIOS" },
        { status: 400 }
      );
    }

    await prisma.$transaction(async (tx) => {
      await tx.servidorVinculo.updateMany({
        where: {
          clienteId,
          servidorId,
          ativo: true,
        },
        data: {
          ativo: false,
          fim: new Date(),
        },
      });

      await tx.servidorVinculo.create({
        data: {
          clienteId,
          usuarioId,
          servidorId,
          cargoId,
          orgaoId,
          tipoVinculo,
          inicio: new Date(inicio),
          ativo: true,
        },
      });
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

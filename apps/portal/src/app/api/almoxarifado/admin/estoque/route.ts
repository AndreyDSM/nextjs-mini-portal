import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES, MODULE_PERMISSIONS } from "@/core/auth/perfisAcesso";

export async function GET(req: NextRequest) {
  try {
 
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_E_USUARIO,
      modulo: "ALMOXARIFADO",
      moduloPerfis: MODULE_PERMISSIONS.ALMOXARIFADO.CONSULTAR,
    });

    if (auth instanceof NextResponse) return auth;

    const { clienteId } = auth;


    const { searchParams } = new URL(req.url);
    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 10, 50);
    const skip = (page - 1) * limit;

    const [total, data] = await Promise.all([
      prisma.almoxarifadoEstoque.count({ where: { clienteId } }),
      prisma.almoxarifadoEstoque.findMany({
        where: { clienteId },
        skip,
        take: limit,
        include: {
          item: true,
          local: true,
        },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data,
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

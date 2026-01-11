import { NextRequest, NextResponse } from "next/server";
import {prisma, TipoCargo} from "@brportais/prisma";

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

    const search = searchParams.get("search") || undefined;
    const tipoParam = searchParams.get("tipo");

    const tipo =
    tipoParam && Object.values(TipoCargo).includes(tipoParam as TipoCargo)
      ? (tipoParam as TipoCargo)
      : undefined;
          const ativo =
      searchParams.get("ativo") !== null
        ? searchParams.get("ativo") === "true"
        : undefined;

        const where: any = {
          clienteId,
          excluidoEm: null,
          ...(ativo !== undefined ? { ativo } : {}),
          ...(tipo ? { tipo } : {}),
          ...(search
            ? {
                OR: [
                  { nome: { contains: search } },
                  { simbolo: { contains: search } },
                ],
              }
            : {}),
        };
        

    const [total, cargos] = await Promise.all([
      prisma.cargo.count({ where }),
      prisma.cargo.findMany({
        where,
        skip,
        take: limit,
        orderBy: { nome: "asc" },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: cargos,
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


import { z } from "zod";
import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";

const createSchema = z.object({
  nome: z.string().min(3),
  simbolo: z.string().optional(),
  tipo: z.enum(["EFETIVO", "COMISSIONADO", "ELETIVO", "TEMPORARIO"]),
  atribuicoes: z.string().optional(),
  baseLegal: z.string().optional(),
  cargaHoraria: z.number().int().positive().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 
    const body = createSchema.parse(await req.json());

    const cargo = await prisma.cargo.create({
      data: {
        clienteId,
        usuarioId,
        ...body,
      },
    });

    return NextResponse.json({ sucesso: true, cargo });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

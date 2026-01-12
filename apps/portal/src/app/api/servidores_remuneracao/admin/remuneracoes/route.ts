import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";

import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const itemSchema = z.object({
  tipo: z.enum(["VENCIMENTO", "DESCONTO", "GRATIFICACAO"]),
  nome: z.string().min(1),
  valor: z.number().positive(),
});

const createSchema = z.object({
  vinculoId: z.string().uuid(),
  mes: z.number().min(1).max(12),
  ano: z.number().min(2000),
  remuneracaoBruta: z.number(),
  remuneracaoLiquida: z.number(),
  descontos: z.number(),
  itens: z.array(itemSchema).optional(),
});


export async function GET(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    const url = new URL(req.url);

    const pagina = parseInt(url.searchParams.get("pagina") || "1", 10);
    const limite = parseInt(url.searchParams.get("limite") || "10", 10);
    const servidorId = url.searchParams.get("servidorId") || undefined;
    const mes = url.searchParams.get("mes")
      ? Number(url.searchParams.get("mes"))
      : undefined;
    const ano = url.searchParams.get("ano")
      ? Number(url.searchParams.get("ano"))
      : undefined;
    const orgaoId = url.searchParams.get("orgaoId") || undefined;

    const skip = (pagina - 1) * limite;

    const where: any = {
      clienteId,
    
      ...(servidorId
        ? {
            vinculo: {
              servidorId,
            },
          }
        : {}),
    
      ...(mes ? { mes } : {}),
      ...(ano ? { ano } : {}),
    
      ...(orgaoId
        ? {
            vinculo: {
              ...(servidorId ? { servidorId } : {}),
              orgaoId,
              ativo: true,
            },
          }
        : {}),
    };    

    const total = await prisma.servidorRemuneracao.count({ where });

    const remuneracoes = await prisma.servidorRemuneracao.findMany({
      where,
      skip,
      take: limite,
      orderBy: [{ ano: "desc" }, { mes: "desc" }],
      select: {
        id: true,
        mes: true,
        ano: true,
        remuneracaoBruta: true,
        descontos: true,
        remuneracaoLiquida: true,
        publicado: true,
        criadoEm: true,
        vinculo: {
          select: {
            id: true,
            tipoVinculo: true,
            orgao: { select: { nome: true } },
            cargo: { select: { nome: true } },
            servidor: {
              select: {
                id: true,
                nome: true,
                matricula: true,
              },
            },
          },
        },
      }      
    });

    return NextResponse.json({
      sucesso: true,
      remuneracoes,
      pagina,
      limite,
      total,
      totalPaginas: Math.ceil(total / limite),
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
    const body = createSchema.parse(await req.json());

    const existente = await prisma.servidorRemuneracao.findFirst({
      where: {
        clienteId,
        vinculoId: body.vinculoId,
        mes: body.mes,
        ano: body.ano,
        
      },
    });

    if (existente) {
      return NextResponse.json(
        { sucesso: false, erro: "Remuneração já cadastrada para este período" },
        { status: 409 }
      );
    }

    const remuneracao = await prisma.servidorRemuneracao.create({
      data: {
        clienteId,
        usuarioId,
        vinculoId: body.vinculoId,
        mes: body.mes,
        ano: body.ano,
        remuneracaoBruta: body.remuneracaoBruta,
        remuneracaoLiquida: body.remuneracaoLiquida,
        descontos: body.descontos,
        itens: body.itens
          ? {
              create: body.itens.map((item) => ({
                tipo: item.tipo,
                nome: item.nome,
                valor: item.valor,
              })),
            }
          : undefined,
      },
      include: {
        itens: true,
      },
    });

    return NextResponse.json({ sucesso: true, remuneracao });
  } catch (err: any) {
    console.error("ERRO CRIAR REMUNERAÇÃO:", err);
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

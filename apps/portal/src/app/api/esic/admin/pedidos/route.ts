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

    const url = new URL(req.url);

    const pagina = parseInt(url.searchParams.get("pagina") || "1", 10);
    const limite = parseInt(url.searchParams.get("limite") || "10", 10);
    const status = url.searchParams.get("status") || undefined;
    const search = url.searchParams.get("search") || undefined;

    const skip = (pagina - 1) * limite;

    const where: any = {
      clienteId,
      ...(status ? { status } : {}),
      ...(search
        ? {
            OR: [
              { protocolo: { contains: search } },
              { assunto: { contains: search } },
              { nome: { contains: search } },
            ],
          }
        : {}),
    };


    const total = await prisma.esicPedido.count({ where });

    const pedidos = await prisma.esicPedido.findMany({
      where,
      orderBy: { dataCriacao: "desc" },
      skip,
      take: limite,
      select: {
        id: true,
        protocolo: true,
        assunto: true,
        nome: true,
        email: true,
        telefone: true,
        descricao: true,
        status: true,
        prazoResposta: true,
        dataCriacao: true,
        anonimo: true,
      },
    });    

    const totalPaginas = Math.ceil(total / limite);

    return NextResponse.json({
      sucesso: true,
      pedidos,
      pagina,
      limite,
      total,
      totalPaginas,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

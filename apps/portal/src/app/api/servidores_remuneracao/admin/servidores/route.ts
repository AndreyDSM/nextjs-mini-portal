import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

/**
 * -----------------------------
 * GET - LISTAGEM DE SERVIDORES
 * -----------------------------
 */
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
      const search = url.searchParams.get("search") || undefined;
      const cargoId = url.searchParams.get("cargoId") || undefined;
      const orgaoId = url.searchParams.get("orgaoId") || undefined;
      const ativo =
        url.searchParams.get("ativo") !== null
          ? url.searchParams.get("ativo") === "true"
          : undefined;
  
      const skip = (pagina - 1) * limite;
  
      const where: any = {
        clienteId,
        excluidoEm: null,
        ...(ativo !== undefined ? { ativo } : {}),
        ...(search
          ? {
              OR: [
                { nome: { contains: search,  } },
                { matricula: { contains: search } },
              ],
            }
          : {}),
        ...(cargoId || orgaoId
          ? {
              vinculos: {
                some: {
                  ativo: true,
                  ...(cargoId ? { cargoId } : {}),
                  ...(orgaoId ? { orgaoId } : {}),
                },
              },
            }
          : {}),
      };
  
      const total = await prisma.servidor.count({ where });
  
      const servidores = await prisma.servidor.findMany({
        where,
        skip,
        take: limite,
        orderBy: { nome: "asc" },
        select: {
          id: true,
          nome: true,
          matricula: true,
          ativo: true,
          vinculos: {
            where: { ativo: true },
            take: 1,
            select: {
              cargo: { select: { id: true, nome: true } },
              orgao: { select: { id: true, nome: true } },
            },
          },
          criadoEm: true,
        },
      });
  
      return NextResponse.json({
        sucesso: true,
        servidores,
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
  

/**
 * -----------------------------
 * POST - CADASTRAR SERVIDOR
 * -----------------------------
 */
const createSchema = z.object({
  nome: z.string().min(3),
  matricula: z.string().min(1),
  cpf: z.string().optional(),
  ativo: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
    try {
      const auth = await guard(req, {
        globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
      });
      if (auth instanceof NextResponse) return auth;
      
      const { clienteId, usuarioId } = auth; 
  
      const body = createSchema.parse(await req.json());
  
      const servidor = await prisma.$transaction(async (tx) => {
        const servidor = await tx.servidor.create({
          data: {
            clienteId,
            usuarioId,
            nome: body.nome,
            matricula: body.matricula,
            cpf: body.cpf,
            ativo: body.ativo ?? true,
          },
        });
  
       
        return servidor;
      });
  
      return NextResponse.json({ sucesso: true, servidor });
    } catch (err: any) {
      return NextResponse.json(
        { sucesso: false, erro: err.message },
        { status: 500 }
      );
    }
  }
  
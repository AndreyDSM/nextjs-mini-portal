// src/app/api/admin/fornecedores/route.ts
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
    const { searchParams } = new URL(req.url);

    const page = Math.max(Number(searchParams.get("page")) || 1, 1);
    const limit = Math.min(Number(searchParams.get("limit")) || 10, 50);
    const skip = (page - 1) * limit;

    const where: any = {
      clienteId,
      ativo: true,
    };

    if (searchParams.get("q")) {
      where.pessoa = {
        nome: { contains: searchParams.get("q")!, mode: "insensitive" },
      };
    }

    const [total, fornecedores] = await Promise.all([
      prisma.fornecedor.count({ where }),
      prisma.fornecedor.findMany({
        where,
        skip,
        take: limit,
        orderBy: { criadoEm: "desc" },
        include: {
          pessoa: true,
        },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      data: fornecedores,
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

export async function POST(req: NextRequest) {
    try {
      const auth = await guard(req, {
        globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
      });
      if (auth instanceof NextResponse) return auth;
      
      const { clienteId } = auth; 
      const body = await req.json();
  
      const {
        tipo,
        nome,
        nomeFantasia,
        documento,
        email,
        telefone,
      } = body;
  
      if (!tipo || !nome || !documento) {
        return NextResponse.json(
          { sucesso: false, erro: "Campos obrigatórios não informados." },
          { status: 400 }
        );
      }
  
      const documentoClean = documento.replace(/[^\d]/g, "");
  
      let pessoa = await prisma.pessoa.findFirst({
        where: {
          clienteId,
          documento: documentoClean,
        },
      });
  
      if (!pessoa) {
        pessoa = await prisma.pessoa.create({
          data: {
            clienteId,
            tipo,
            nome,
            nomeFantasia,
            documento: documentoClean,
            email,
            telefone,
          },
        });
      }
  
      const existente = await prisma.fornecedor.findFirst({
        where: {
          clienteId,
          pessoaId: pessoa.id,
          ativo: true,
        },
      });
  
      if (existente) {
        return NextResponse.json(
          { sucesso: false, erro: "Fornecedor já cadastrado." },
          { status: 409 }
        );
      }
  
      const fornecedor = await prisma.fornecedor.create({
        data: {
          clienteId,
          pessoaId: pessoa.id,
        },
        include: {
          pessoa: true,
        },
      });
  
      return NextResponse.json(
        { sucesso: true, data: fornecedor },
        { status: 201 }
      );
    } catch (err: any) {
      console.error(err);
      return NextResponse.json(
        { sucesso: false, erro: "Erro ao criar fornecedor." },
        { status: 500 }
      );
    }
  }
  
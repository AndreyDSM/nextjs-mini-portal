import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import bcrypt from "bcryptjs";
import { requireAdmin, requireSuperAdmin } from "@/core/auth/permissions";
import { safeUser } from "@/core/usuarios/safeUser";
import { usuarioCreateSchema } from "@/core/usuarios/usuarioSchema";
import z from "zod";

export async function GET() {
  const user = await requireAdmin();
  if (user instanceof NextResponse) return user;

  const where = user.perfil === "SUPERADMIN"
    ? {}
    : { clienteId: user.clienteId };

  const usuarios = await prisma.usuario.findMany({
    where,
    orderBy: { nome: "asc" },
  });

  return NextResponse.json({
    sucesso: true,
    usuarios: usuarios.map(safeUser),
  });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if (auth instanceof NextResponse) return auth;

  const body = await req.json();
  const parsed = usuarioCreateSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        sucesso: false,
        erros: parsed.error.issues.map((i) => ({
          campo: i.path.join("."),
          mensagem: i.message,
        })),
      },
      { status: 400 }
    );
  }

  const data = parsed.data;


  /**
   * 🔐 RESOLUÇÃO DO TENANT
   * - SUPERADMIN → header x-cliente-id
   * - ADMIN → auth.clienteId
   */
  const tenantClienteId =
    auth.perfil === "SUPERADMIN"
      ? req.headers.get("x-cliente-id")
      : auth.clienteId;

  if (!tenantClienteId) {
    return NextResponse.json(
      { sucesso: false, erro: "Contexto de cliente inválido." },
      { status: 400 }
    );
  }

  /**
   * 🔐 HASH DA SENHA
   */
  const senhaHash = await bcrypt.hash(data.senha, 10);

  /**
   * 📦 RESOLVER MÓDULOS E PERFIS
   */
  const modulosRelacionados: {
    moduloId: string;
    perfilId: string;
  }[] = [];

  if (data.modulos?.length) {
    for (const m of data.modulos) {
      const modulo = await prisma.modulo.findUnique({
        where: { codigo: m.moduloCodigo },
      });

      if (!modulo) {
        return NextResponse.json(
          { sucesso: false, erro: `MODULO_INVALIDO_${m.moduloCodigo}` },
          { status: 400 }
        );
      }

      const perfilModulo = await prisma.moduloPerfil.findFirst({
        where: {
          moduloId: modulo.id,
          codigo: m.perfilCodigo,
        },
      });

      if (!perfilModulo) {
        return NextResponse.json(
          {
            sucesso: false,
            erro: `PERFIL_INVALIDO_${m.perfilCodigo}_MODULO_${m.moduloCodigo}`,
          },
          { status: 400 }
        );
      }

      modulosRelacionados.push({
        moduloId: modulo.id,
        perfilId: perfilModulo.id,
      });
    }
  }

  const clienteExiste = await prisma.cliente.findUnique({
    where: { id: tenantClienteId },
  });
  
  if (!clienteExiste) {
    return NextResponse.json(
      { sucesso: false, erro: "CLIENTE_NAO_ENCONTRADO" },
      { status: 400 }
    );
  }
  

  /**
   * 💾 CRIAR USUÁRIO
   */
  try{
    const usuario = await prisma.usuario.create({
      data: {
        nome: data.nome,
        email: data.email,
        cpf: data.cpf,
        telefone: data.telefone,
        senhaHash,
        perfil: data.perfil,
        clienteId: tenantClienteId,
    
        modulos: {
          create: modulosRelacionados,
        },
    
        orgaos: data.orgaos?.length
          ? {
              create: data.orgaos.map((orgaoId) => ({
                clienteId: tenantClienteId,
                orgaoId,
              })),
            }
          : undefined,
      },
      include: {
        modulos: {
          include: {
            modulo: true,
            perfil: true,
          },
        },
        orgaos: {
          include: {
            orgao: true,
          },
        },
      },
    });
    

  return NextResponse.json(
    { sucesso: true, usuario: safeUser(usuario) },
    { status: 201 }
  );
} catch (err: any) {
  if (err.code === "P2002") {
    const fields = err.meta?.target ?? [];

    if (fields.includes("email")) {
      return NextResponse.json(
        { sucesso: false, erro: "E-mail já cadastrado" },
        { status: 400 }
      );
    }

    if (fields.includes("cpf")) {
      return NextResponse.json(
        { sucesso: false, erro: "CPF já cadastrado" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { sucesso: false, erro: "Dados duplicados" },
      { status: 400 }
    );
  }

  console.error(err);

  return NextResponse.json(
    { sucesso: false, erro: "Erro ao criar usuário" },
    { status: 500 }
  );
  }
}
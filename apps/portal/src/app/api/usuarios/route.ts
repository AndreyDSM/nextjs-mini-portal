import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import bcrypt from "bcryptjs";
import { requireAdmin, requireSuperAdmin } from "@/src/core/auth/permissions";
import { safeUser } from "@/src/core/usuarios/safeUser";
import { usuarioCreateSchema } from "@/src/core/usuarios/usuarioSchema";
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
  const user = await requireAdmin();
  if (user instanceof NextResponse) return user;

  let data: z.infer<typeof usuarioCreateSchema>;

  try {
    data = usuarioCreateSchema.parse(await req.json());
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        {
          sucesso: false,
          erros: err.issues.map((issue) => ({
            campo: issue.path.join("."),
            mensagem: issue.message,
          })),
        },
        { status: 400 }
      );
    }

    throw err;
  }

  const isSuperAdmin = user.perfil === "SUPERADMIN";

  if (data.perfil === "SUPERADMIN" && !isSuperAdmin) {
    return NextResponse.json(
      { sucesso: false, mensagem: "Apenas SUPERADMIN pode criar SUPERADMIN." },
      { status: 403 }
    );
  }

  const clienteIdFinal = isSuperAdmin ? data.clienteId : user.clienteId;

  if (!clienteIdFinal) {
    return NextResponse.json(
      { sucesso: false, mensagem: "clienteId é obrigatório." },
      { status: 400 }
    );
  }

  const senhaHash = await bcrypt.hash(data.senha, 10);

  try {
    const usuario = await prisma.usuario.create({
      data: {
        nome: data.nome,
        email: data.email,
        cpf: data.cpf, 
        telefone: data.telefone ?? null,
        senhaHash,
        perfil: data.perfil,
        clienteId: clienteIdFinal,
      },
    });

    return NextResponse.json(
      { sucesso: true, usuario: safeUser(usuario) },
      { status: 201 }
    );
  } catch (e: any) {
    if (e?.code === "P2002") {
      const target = String(e.meta?.target ?? "");
      if (target.includes("clienteId_email")) {
        return NextResponse.json(
          { sucesso: false, mensagem: "E-mail já cadastrado para este cliente." },
          { status: 409 }
        );
      }
      if (target.includes("clienteId_cpf")) {
        return NextResponse.json(
          { sucesso: false, mensagem: "CPF já cadastrado para este cliente." },
          { status: 409 }
        );
      }
    }

    console.error("Erro ao criar usuário:", e);
    return NextResponse.json(
      { sucesso: false, mensagem: "Erro inesperado ao criar usuário." },
      { status: 500 }
    );
  }
}
import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{}> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    const { searchParams } = new URL(req.url);
    const processoId = searchParams.get("processoId");

    if (!processoId) {
      return NextResponse.json(
        { sucesso: false, erro: "processoId é obrigatório." },
        { status: 400 }
      );
    }

    const participantes = await prisma.licitacaoParticipante.findMany({
      where: {
        clienteId,
        processoId,
        ativo: true,
        excluidoEm: null,
      },
      orderBy: { razaoSocial: "asc" },
    });

    return NextResponse.json({ sucesso: true, data: participantes });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{}> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 
    const body = await req.json();

    const {
      processoId,
      razaoSocial,
      documento,
      email,
      telefone,
    } = body;

    if (!processoId || !razaoSocial || !documento) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "processoId, razão social e documento são obrigatórios.",
        },
        { status: 400 }
      );
    }

    const existente = await prisma.licitacaoParticipante.findFirst({
      where: {
        processoId,
        documento,
        clienteId,
      },
    });

    if (existente) {
      if (!existente.ativo) {
        const reativado = await prisma.licitacaoParticipante.update({
          where: { id: existente.id },
          data: {
            ativo: true,
            excluidoEm: null,
            razaoSocial,
            email,
            telefone,
          },
        });

        return NextResponse.json({ sucesso: true, data: reativado });
      }

      return NextResponse.json(
        { sucesso: false, erro: "Participante já cadastrado neste processo." },
        { status: 409 }
      );
    }

    const participante = await prisma.licitacaoParticipante.create({
      data: {
        clienteId,
        usuarioId,
        processoId,
        razaoSocial,
        documento,
        email,
        telefone,
      },
    });

    return NextResponse.json(
      { sucesso: true, data: participante },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

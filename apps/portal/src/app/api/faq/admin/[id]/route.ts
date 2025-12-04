import { NextResponse, NextRequest } from "next/server";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { z } from "zod";

const schema = z.object({
  pergunta: z.string().min(10, "A pergunta deve conter 10 caracteres ou mais."),
  resposta: z.string().min(20, "A resposta deve conter 20 caracteres ou mais."),
  ativa: z.boolean().optional(),
});

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) {
    return admin;
  }

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;
  const { clienteId } = tenant;

  const { id } = await params;

  if (!id) {
    return NextResponse.json(
      {
        sucesso: false,
        mensagem: "Id da FAQ é obrigatório.",
      },
      {
        status: 400,
      }
    );
  }

  const faq = await prisma.faq.findFirst({
    where: {
      id,
      clienteId,
      excluidoEm: null,
    },
  });

  if (!faq) {
    return NextResponse.json(
      { sucesso: false, mensagem: "FAQ não encontrada para este cliente." },
      { status: 404 }
    );
  }

  return NextResponse.json({ sucesso: true, faq });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) {
    return admin;
  }

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;
  const { clienteId } = tenant;

  const { id } = await params;

  if (!id) {
    return NextResponse.json(
      {
        sucesso: false,
        mensagem: "Id da FAQ é obrigatório.",
      },
      {
        status: 400,
      }
    );
  }

  const body = schema.safeParse(await req.json());
  if (!body.success) {
    return NextResponse.json(
      { sucesso: false, mensagem: body.error.issues[0].message },
      { status: 400 }
    );
  }

  const faq = await prisma.faq.updateMany({
    where: {
      id,
      clienteId,
      excluidoEm: null,
    },
    data: {
      pergunta: body.data.pergunta,
      resposta: body.data.resposta,
      ...(Object.keys(body.data).includes("ativa") && {
        ativa: body.data.ativa,
      }),
      atualizadoEm: new Date(),
    },
  });

  if (faq.count === 0) {
    return NextResponse.json(
      { sucesso: false, mensagem: "FAQ não encontrada para este cliente." },
      { status: 404 }
    );
  }

  return NextResponse.json({ sucesso: true });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) {
    return admin;
  }

  const tenant = await resolveTenant(req);
  if (tenant instanceof NextResponse) return tenant;
  const { clienteId } = tenant;

  const { id } = await params;

  const result = await prisma.faq.updateMany({
    where: {
      id,
      clienteId,
      excluidoEm: null,
    },
    data: { excluidoEm: new Date() },
  });

  if (result.count === 0) {
    return NextResponse.json(
      { sucesso: false, mensagem: "FAQ não encontrada para este cliente." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    sucesso: true,
    mensagem: "FAQ removida com sucesso.",
  });
}

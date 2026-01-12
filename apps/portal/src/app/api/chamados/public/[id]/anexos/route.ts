import { requireAuth } from "@/core/auth/permissions";
import {
  allowedDocumentTypes,
  allowedImageTypes,
  validateFile,
} from "@/core/storage/fileValidation";
import { uploadFile } from "@/core/storage/uploadFile";
import { prisma } from "@brportais/prisma";
import { NextResponse } from "next/server";
import z from "zod";
import { pt } from "zod/locales";

z.config(pt());

const TicketAnexoSchema = z.object({
  ticketId: z.uuidv4("Id do chamado inválido."),
  mensagemId: z.uuidv4().optional(),
});

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const tenant = await requireAuth();
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const ticketId = (await params).id;

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const mensagemId = formData.get("mensagemId")?.toString() || undefined;

    if (!file) {
      return NextResponse.json(
        { sucesso: false, mensagem: "Arquivo não enviado." },
        { status: 400 }
      );
    }

    validateFile(file, 5, [...allowedDocumentTypes, ...allowedImageTypes]);

    const inputs = TicketAnexoSchema.safeParse({
      ticketId,
      mensagemId,
    });

    if (!inputs.success) {
      return NextResponse.json(
        { sucesso: false, mensagem: inputs.error.issues[0].message },
        { status: 400 }
      );
    }

    const ticket = await prisma.ticket.findFirst({
      where: {
        id: ticketId,
        clienteId: clienteId,
      },
    });

    if (!ticket) {
      return NextResponse.json(
        { sucesso: false, mensagem: "Chamado não encontrado." },
        { status: 404 }
      );
    }

    const uploadedFile = await uploadFile({
      file,
      bucket: process.env.MAGALU_PUBLIC_BUCKET!,
      folder: `anexos/${ticketId}/${file.name}`,
    });

    const anexo = await prisma.ticketAnexo.create({
      data: {
        ticketId,
        ...(mensagemId && { mensagemId }),
        nomeArquivo: file.name,
        url: uploadedFile.url,
        tipoMime: file.type,
        tamanho: file.size,
      },
    });

    await prisma.ticket.update({
      where: { id: ticketId },
      data: { status: "EM_ATENDIMENTO" },
    });

    return NextResponse.json({ sucesso: true, data: anexo }, { status: 201 });
  } catch (error) {
    const msgError = error instanceof Error ? error.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

// GET /api/licitacoes/admin/processos/[id]/documentos
import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { uploadFile } from "@/core/storage/uploadFile";
import { validateFile, allowedDocumentTypes } from "@/core/storage/fileValidation";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { id: processoId } = await context.params;

    const documentos = await prisma.licitacaoDocumento.findMany({
      where: {
        processoId,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      orderBy: { criadoEm: "desc" },
    });

    return NextResponse.json({
      sucesso: true,
      data: documentos,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

export async function POST(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) {
    try {
      const auth = await guard(req, {
        globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
      });
      if (auth instanceof NextResponse) return auth;
      
      const { clienteId, usuarioId } = auth; 
      const { id: processoId } = await context.params;
  
      const form = await req.formData();
  
      const tipo = form.get("tipo")?.toString();
      const descricao = form.get("descricao")?.toString();
      const arquivo = form.get("arquivo") as File | null;
  
      if (!tipo || !descricao || !arquivo) {
        return NextResponse.json(
          { sucesso: false, erro: "Campos obrigatórios não informados." },
          { status: 400 }
        );
      }
  
      validateFile(arquivo, 10, allowedDocumentTypes);
  
      const uploaded = await uploadFile({
        file: arquivo,
        bucket: process.env.MAGALU_PUBLIC_BUCKET!,
        folder: `licitacoes/${clienteId}/${processoId}`,
      });
  
      const documento = await prisma.licitacaoDocumento.create({
        data: {
          clienteId,
          usuarioId,
          processoId,
          tipo: tipo as any,
          descricao,
          urlPublica: uploaded.url,
        },
      });
  
      return NextResponse.json(
        { sucesso: true, data: documento },
        { status: 201 }
      );
    } catch (err: any) {
      console.error(err);
      return NextResponse.json(
        { sucesso: false, erro: "Erro ao enviar documento." },
        { status: 500 }
      );
    }
  }
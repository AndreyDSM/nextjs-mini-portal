// src/app/admin/orgaos/endereco/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@brportais/prisma";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";

// ---------------- VALIDATION ----------------
const schema = z.object({
  logradouro: z.string().min(3, "Logradouro inválido"),
  numero: z.string().optional(),
  complemento: z.string().optional(),
  bairro: z.string().min(2, "Bairro inválido"),
  cidade: z.string().min(2, "Cidade inválida"),
  estado: z.string().min(2).max(2, "UF deve ter 2 letras"),
  cep: z.string().optional()
});

// ---------------- POST / PUT ----------------
export async function POST(req: NextRequest) {
  try {
    // 🔹 Permissão
    const admin = await requireAdmin();
    if (admin instanceof NextResponse) return admin;

    // 🔹 Multi-tenant seguro
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    // 🔹 Validação do body
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: parsed.error.issues[0].message
        },
        { status: 400 }
      );
    }

    // 🔹 Usuário que está alterando
    const user = await getUserFromRequest();
    const usuarioId = user?.usuarioId ?? null;

    // 🔹 Verifica se endereço já existe
    const existente = await prisma.enderecoOrgao.findUnique({
      where: { clienteId }
    });

    let endereco;

    if (existente) {
      // -------- UPDATE --------
      endereco = await prisma.enderecoOrgao.update({
        where: { clienteId },
        data: {
          ...parsed.data,
          usuarioId
        }
      });
    } else {
      // -------- CREATE --------
      endereco = await prisma.enderecoOrgao.create({
        data: {
          ...parsed.data,
          clienteId,
          usuarioId
        }
      });
    }

    return NextResponse.json(
      { sucesso: true, endereco },
      { status: 200 }
    );

  } catch (err: any) {
    console.log("ERRO ENDERECO:", err);
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

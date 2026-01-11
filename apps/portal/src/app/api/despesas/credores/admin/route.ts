import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import {
  limparDocumento,
  isValidCPF,
  isValidCNPJ,
} from "@/core/utils/documentos";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const createSchema = z
  .object({
    nome: z.string().min(2),
    nomeFantasia: z.string().optional(),
    cpfCnpj: z.string().min(11),
    tipoPessoa: z.enum(["FISICA", "JURIDICA"]),
    email: z.string().email().optional(),
    telefone: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const doc = limparDocumento(data.cpfCnpj);

    if (data.tipoPessoa === "FISICA" && !isValidCPF(doc)) {
      ctx.addIssue({
        path: ["cpfCnpj"],
        message: "CPF inválido.",
        code: z.ZodIssueCode.custom,
      });
    }

    if (data.tipoPessoa === "JURIDICA" && !isValidCNPJ(doc)) {
      ctx.addIssue({
        path: ["cpfCnpj"],
        message: "CNPJ inválido.",
        code: z.ZodIssueCode.custom,
      });
    }
  });

export async function POST(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 
    const body = createSchema.parse(await req.json());
    const documento = limparDocumento(body.cpfCnpj);

    // 🔒 Documento duplicado
    const docExistente = await prisma.pessoa.findFirst({
      where: {
        clienteId,
        documento,
        excluidoEm: null,
      },
    });

    if (docExistente) {
      return NextResponse.json(
        { sucesso: false, erro: "CPF_CNPJ_JA_CADASTRADO" },
        { status: 409 }
      );
    }

    // 🔒 Nome duplicado
    const nomeExistente = await prisma.pessoa.findFirst({
      where: {
        clienteId,
        OR: [
          { nome: body.nome },
          ...(body.nomeFantasia ? [{ nomeFantasia: body.nomeFantasia }] : []),
        ],
        excluidoEm: null,
      },
    });

    if (nomeExistente) {
      return NextResponse.json(
        { sucesso: false, erro: "NOME_JA_CADASTRADO" },
        { status: 409 }
      );
    }

    const credor = await prisma.$transaction(async (tx) => {
      const pessoa = await tx.pessoa.create({
        data: {
          clienteId,
          tipo: body.tipoPessoa,
          nome: body.nome,
          nomeFantasia: body.nomeFantasia,
          documento,
          email: body.email,
          telefone: body.telefone,
        },
      });

      return tx.credor.create({
        data: {
          clienteId,
          usuarioId,
          pessoaId: pessoa.id,
        },
        include: {
          pessoa: true,
        },
      });
    });

    return NextResponse.json({ sucesso: true, data: credor }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 400 }
    );
  }
}

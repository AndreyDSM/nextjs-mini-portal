import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { z } from "zod";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

const itemSchema = z.object({
  tipo: z.enum(["VENCIMENTO", "DESCONTO", "GRATIFICACAO"]),
  nome: z.string().min(1),
  valor: z.number().positive(),
});

const registroSchema = z.object({
  vinculoId: z.string().uuid(),
  itens: z.array(itemSchema).min(1),
});

const importSchema = z.object({
  ano: z.number().min(2000),
  mes: z.number().min(1).max(12),
  registros: z.array(registroSchema).min(1),
});

/* =========================
   POST - IMPORTAR EM LOTE
========================= */

export async function POST(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 
    const body = importSchema.parse(await req.json());

    let criadas = 0;
    let ignoradas = 0;
    const erros: any[] = [];

    for (const registro of body.registros) {
      try {
        // Verifica se já existe remuneração para o vínculo/mês/ano
        const existente = await prisma.servidorRemuneracao.findFirst({
          where: {
            clienteId,
            vinculoId: registro.vinculoId,
            ano: body.ano,
            mes: body.mes,
          },
        });

        if (existente) {
          ignoradas++;
          continue;
        }

        // Calcula valores
        const remuneracaoBruta = registro.itens
          .filter(i => i.tipo !== "DESCONTO")
          .reduce((s, i) => s + i.valor, 0);

        const descontos = registro.itens
          .filter(i => i.tipo === "DESCONTO")
          .reduce((s, i) => s + i.valor, 0);

        const remuneracaoLiquida = remuneracaoBruta - descontos;

        // Cria remuneração
        await prisma.servidorRemuneracao.create({
          data: {
            clienteId,
            usuarioId,
            vinculoId: registro.vinculoId,
            ano: body.ano,
            mes: body.mes,
            remuneracaoBruta,
            descontos,
            remuneracaoLiquida,
            itens: {
              create: registro.itens.map(item => ({
                tipo: item.tipo,
                nome: item.nome,
                valor: item.valor,
              })),
            },
          },
        });

        criadas++;
      } catch (err: any) {
        erros.push({
          vinculoId: registro.vinculoId,
          erro: err.message,
        });
      }
    }

    return NextResponse.json({
      sucesso: true,
      resumo: {
        totalRecebidos: body.registros.length,
        criadas,
        ignoradas,
        erros: erros.length,
      },
      erros,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

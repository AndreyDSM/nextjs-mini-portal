import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { requireAdmin } from "@/src/core/auth/permissions";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import prisma from "@brportais/prisma";
import { format } from "fast-csv";
import { NextRequest, NextResponse } from "next/server";
import { WriteStream } from "node:fs";

export async function GET(req: NextRequest) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const user = await getUserFromRequest();
    const usuarioId = user?.usuarioId;

    if (!usuarioId) {
      return NextResponse.json(
        { sucesso: false, erro: "Id do usuário não encontrado" },
        { status: 404 }
      );
    }

    const csvStream = format({ headers: true });

    const readable = new WriteStream({
      write() {},
    });

    csvStream.pipe(readable);

    (async () => {
      try {
        const batchSize = 100;

        for (let skip = 0; ; skip += batchSize) {
          const empenhos = await prisma.empenho.findMany({
            take: batchSize,
            skip,
            select: {
              numero: true,
              valorEmpenhado: true,
              dataEmpenho: true,
              ano: true,
              descricao: true,
            },
            where: {
              excluidoEm: null,
              clienteId: clienteId,
            },
          });

          if (empenhos.length === 0) break;

          for (const empenho of empenhos) {
            csvStream.write({
              numero: empenho.numero,
              valor_empenhado: empenho.valorEmpenhado,
              data_empenho: empenho.dataEmpenho,
              ano: empenho.ano,
              descricao: empenho.descricao,
            });
          }
        }

        csvStream.end();
      } catch (error) {
        csvStream.destroy(error as Error);
      }
    })();

    const filename = "empenhos_csv";

    return new Response(readable as never, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="${filename}.csv"`,
      },
    });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json({ sucesso: false, erro: msgError }, { status: 500 });
  }
}

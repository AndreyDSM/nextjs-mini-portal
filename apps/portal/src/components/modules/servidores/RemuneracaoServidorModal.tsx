"use client";

import { useEffect, useState } from "react";
import { Modal } from "@/src/components/ui/Modal/Modal";
import { Button } from "@/src/components/ui/Button/Button";
import { Pagination } from "@/src/components/ui/Pagination/Pagination";
import { listarRemuneracoesAdmin } from "@/src/services/servidoresRemuneracao";
import type { RemuneracaoDTO } from "@/src/types/servidoresRemuneracao";
import NovaRemuneracaoModal from "./NovoRemuneracaoModal";
import ImportarRemuneracoesModal from "./ImportarRemuneracoesModal";
import ImportarRemuneracoesCsvModal from "./ImportarRemuneracoesCsvModal";
import { formatCurrencyBR } from "@/src/core/utils/utils";

interface Props {
  open: boolean;
  servidorId: string;
  onClose: () => void;
  onSaved?: () => void | Promise<void>;
}

export default function RemuneracaoServidorModal({
  open,
  servidorId,
  onClose,
  onSaved,
}: Props) {
  const [remuneracoes, setRemuneracoes] = useState<RemuneracaoDTO[]>([]);
  const [loading, setLoading] = useState(false);
  const [openImportar, setOpenImportar] = useState(false);
  const [openNovaRemuneracao, setOpenNovaRemuneracao] = useState(false);
  const [openImportarCsv, setOpenImportarCsv] = useState(false);

  // paginação
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);
  const [totalPages, setTotalPages] = useState(1);


  function money(value: unknown): string {
    const n = Number(value ?? 0);
    return formatCurrencyBR(Number.isNaN(n) ? 0 : n);
  }


  async function fetchRemuneracoes(p = page, l = limit) {
    setLoading(true);
    try {
      const res = await listarRemuneracoesAdmin({
        servidorId,
        page: p,
        limit: l,
      });

      if (!res?.sucesso) throw new Error("Erro ao listar remunerações");

      setRemuneracoes(res.remuneracoes || []);

      setTotalPages(res.totalPaginas || 1);
    } catch (err) {
      console.error(err);
      setRemuneracoes([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }

  // ao abrir ou trocar servidor
  useEffect(() => {
    if (!open) return;

    setOpenNovaRemuneracao(false);

    // reinicia paginação ao trocar servidor / abrir
    setPage(1);
    setLimit(50);

    fetchRemuneracoes(1, 50);
  }, [open, servidorId]);

  // quando mudar página/limite (com modal aberto)
  useEffect(() => {
    if (!open) return;
    fetchRemuneracoes(page, limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, limit]);

  return (
    <Modal open={open} onClose={onClose} width="900px">
      <div className="flex justify-between mb-4">
        <h2 className="text-lg font-semibold">Remuneração</h2>

        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => setOpenImportar(true)}
          >
            Gerar remunerações do mês
          </Button>

          <Button
            variant="secondary"
            onClick={() => setOpenImportarCsv(true)}
          >
            Importar CSV
          </Button>

          <Button
            className="btn-primary"
            onClick={() => setOpenNovaRemuneracao(true)}
          >
            Nova remuneração
          </Button>
        </div>

      </div>


      {loading ? (
        <p>Carregando...</p>
      ) : remuneracoes.length === 0 ? (
        <div className="text-sm text-slate-500 border rounded-md p-4">
          Nenhuma remuneração encontrada para este servidor.
        </div>
      ) : (
        <div className="rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">
          <table className="w-full border-collapse">
            <thead className="bg-slate-100 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Competência
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Bruta
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Descontos
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Líquida
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {remuneracoes.map((r) => (
                <tr key={r.id} className="border-b last:border-0 hover:bg-slate-50 transition">
                  <td className="px-4 py-3 text-sm text-slate-700">
                    {`${String(r.mes).padStart(2, "0")}/${r.ano}`}
                  </td>

                  <td className="px-4 py-3 text-sm text-slate-700">
                    {money(r.remuneracaoBruta)}
                  </td>

                  <td className="px-4 py-3 text-sm text-slate-700">
                    {money(r.descontos)}
                  </td>

                  <td className="px-4 py-3 text-sm text-slate-700 font-medium">
                    {money(r.remuneracaoLiquida)}
                  </td>


                  <td className="px-4 py-3 text-sm text-slate-700">
                    {"publicado" in r && (r as any).publicado ? "Publicado" : "Rascunho"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-4">
        <Pagination
          pagina={page}
          totalPaginas={totalPages}
          limite={limit}
          onPageChange={setPage}
          onLimitChange={(l) => {
            setLimit(l);
            setPage(1);
          }}
        />
      </div>

      <NovaRemuneracaoModal
        open={openNovaRemuneracao}
        servidorId={servidorId}
        onClose={() => setOpenNovaRemuneracao(false)}
        onSaved={async () => {
          setOpenNovaRemuneracao(false);
          setPage(1);
          await fetchRemuneracoes(1, limit);
          await onSaved?.();
        }}
      />

      <ImportarRemuneracoesCsvModal
        open={openImportarCsv}
        onClose={() => setOpenImportarCsv(false)}
        onSaved={async () => {
          setOpenImportarCsv(false);
          setPage(1);
          await fetchRemuneracoes(1, limit);
          await onSaved?.();
        }}
      />


      <ImportarRemuneracoesModal
        open={openImportar}
        onClose={() => setOpenImportar(false)}
        onSaved={async () => {
          setOpenImportar(false);
          setPage(1);
          await fetchRemuneracoes(1, limit);
          await onSaved?.();
        }}
      />

    </Modal>
  );
}

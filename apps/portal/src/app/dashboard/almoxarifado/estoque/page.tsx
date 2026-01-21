"use client";

import { useEffect, useMemo, useState } from "react";
import { Table, type TableColumn } from "@/components/ui/Table";
import { Pagination } from "@/components/ui/Pagination/Pagination";
import { Button } from "@/components/ui/Button/Button";
import { useToast } from "@ui/toast";

import { listEstoqueAdmin, movimentoAjuste } from "@/services/almoxarifado";
import EstoqueAjusteModal from "@/components/modules/almoxarifado/EstoqueModal";
import type { EstoqueDTO } from "@/types/almoxarifado";

export default function EstoquePage() {
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<EstoqueDTO[]>([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const [estoqueSelecionado, setEstoqueSelecionado] =
    useState<EstoqueDTO | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await listEstoqueAdmin({ page, limit });
      if (!res?.sucesso) throw new Error();

      setData(res.data ?? []);
      setTotalPages(res.pagination?.totalPages ?? 1);
    } catch {
      showToast("Erro ao carregar estoque", "error");
    } finally {
      setLoading(false);
    }
  }

  function ErroAjuste(erro?: string) {
    if (!erro) {
      showToast("Erro inesperado ao ajustar estoque", "error");
      return;
    }
  
    if (erro.startsWith("[")) {
      try {
        const parsed = JSON.parse(erro);
  
        const msg =
          parsed?.[0]?.message ||
          "Dados inválidos para ajuste de estoque";
  
        showToast(msg, "warning");
        return;
      } catch {
        showToast("Erro de validação", "warning");
        return;
      }
    }
  
    // 🔹 Erros de negócio
    switch (erro) {
      case "ESTOQUE_INSUFICIENTE":
        showToast("Quantidade insuficiente em estoque", "warning");
        break;
  
      case "ITEM_NAO_ENCONTRADO":
        showToast("Item não encontrado", "error");
        break;
  
      default:
        showToast("Erro ao ajustar estoque", "error");
    }
  }
  

  useEffect(() => {
    load();
  }, [page, limit]);

  const columns: TableColumn<EstoqueDTO>[] = useMemo(
    () => [
      { header: "Item", render: (e) => e.item.nome },
      { header: "Local", render: (e) => e.local.nome },
      {
        header: "Quantidade",
        render: (e) => {
          const min = e.item.estoqueMinimo ?? 0;
          let badge = "green";
          if (e.quantidade <= min) badge = "red";
          else if (e.quantidade <= min * 1.5) badge = "yellow";

          return (
            <span className={`br-badge br-badge--${badge}`}>
              {e.quantidade}
            </span>
          );
        },
      },
      {
        header: "Ações",
        className: "br-text-right",
        render: (e) => (
          <Button
            variant="secondary"
            onClick={() => setEstoqueSelecionado(e)}
          >
            Ajustar
          </Button>
        ),
      },
    ],
    []
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="title">Estoque</h1>
        <p className="text-sm text-slate-500">
          Visão consolidada do estoque por item e local
        </p>
      </div>

      <Table
        columns={columns}
        data={data}
        loading={loading}
        emptyMessage="Nenhum item em estoque"
        rowKey={(e) => e.id}
      />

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

      {estoqueSelecionado && (
        <EstoqueAjusteModal
          open
          estoque={estoqueSelecionado}
          onClose={() => setEstoqueSelecionado(null)}
          onSubmit={async (payload) => {
            const res = await movimentoAjuste(payload);
          
            if (!res?.sucesso) {
              ErroAjuste(res?.erro);
              return;
            }
          
            showToast("Estoque ajustado com sucesso", "success");
            setEstoqueSelecionado(null);
            load();
          }}
          
        />
      )}
    </div>
  );
}

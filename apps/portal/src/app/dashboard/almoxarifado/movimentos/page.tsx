"use client";

import { useEffect, useMemo, useState } from "react";
import { Table, type TableColumn } from "@/components/ui/Table";
import { Pagination } from "@/components/ui/Pagination/Pagination";
import { Button } from "@/components/ui/Button/Button";
import { useToast } from "@ui/toast";

import { listMovimentos } from "@/services/almoxarifado";
import MovimentoCreateModal from "@/components/modules/almoxarifado/MovimentoCreateModal";

type MovimentoDTO = {
  id: string;
  dataMovimento: string;
  tipo: "ENTRADA" | "SAIDA" | "AJUSTE";
  quantidade: number;
  saldoApos: number;
  item?: { nome: string };
  local?: { nome: string };
};

export default function MovimentosPage() {
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [movimentos, setMovimentos] = useState<MovimentoDTO[]>([]);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const [filtros, setFiltros] = useState<any>({});
  const [openFiltro, setOpenFiltro] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await listMovimentos({ page, limit, ...filtros });
      if (!res?.sucesso) throw new Error();

      setMovimentos(res.data ?? []);
      setTotalPages(res.pagination?.totalPages ?? 1);
    } catch {
      showToast("Erro ao carregar movimentações", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [page, limit, filtros]);

  const columns: TableColumn<MovimentoDTO>[] = useMemo(
    () => [
      {
        header: "Data",
        render: (m) =>
          new Date(m.dataMovimento).toLocaleString("pt-BR"),
      },
      { header: "Item", render: (m) => m.item?.nome ?? "-" },
      { header: "Local", render: (m) => m.local?.nome ?? "-" },
      {
        header: "Tipo",
        render: (m) => {
          const map: Record<string, string> = {
            ENTRADA: "green",
            SAIDA: "red",
            AJUSTE: "blue",
          };
          return (
            <span className={`br-badge br-badge--${map[m.tipo]}`}>
              {m.tipo}
            </span>
          );
        },
      },
      { header: "Qtd", render: (m) => m.quantidade },
      { header: "Saldo após", render: (m) => m.saldoApos },
    ],
    []
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="title">Movimentações</h1>

        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setOpenFiltro(true)}>
            Filtrar
          </Button>
          <Button className="btn-primary" onClick={() => setOpenCreate(true)}>
            Nova movimentação
          </Button>
        </div>
      </div>

      <Table
        columns={columns}
        data={movimentos}
        loading={loading}
        emptyMessage="Nenhuma movimentação registrada"
        rowKey={(m) => m.id}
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

    
      <MovimentoCreateModal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        onSuccess={load}
      />
    </div>
  );
}

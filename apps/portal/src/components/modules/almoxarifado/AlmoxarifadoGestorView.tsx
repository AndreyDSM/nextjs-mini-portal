"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button/Button";
import { Table, type TableColumn } from "@/components/ui/Table";
import { Pagination } from "@/components/ui/Pagination/Pagination";
import { useToast } from "@ui/toast";

/* ============================
 * TIPOS
 * ============================ */
type MovimentoDTO = {
  id: string;
  tipo: "ENTRADA" | "SAIDA" | "AJUSTE";
  quantidade: number;
  saldoApos: number;
  dataMovimento: string;
  item?: { nome: string };
  local?: { nome: string };
};

type ResumoDTO = {
  itens: {
    total: number;
    estoqueCritico: number;
  };
  requisicoes: {
    pendentes: number;
  };
};

/* ============================
 * COMPONENTE
 * ============================ */
export default function AlmoxarifadoGestorView() {
  const router = useRouter();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);

  const [resumo, setResumo] = useState<ResumoDTO | null>(null);
  const [movimentos, setMovimentos] = useState<MovimentoDTO[]>([]);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const LIMIT = 5;

  /* ============================
   * LOAD
   * ============================ */
  async function load() {
    setLoading(true);

    try {
      const [resResumo, resMov] = await Promise.all([
        fetch("/api/almoxarifado/admin/resumo", {
          credentials: "include",
        }),
        fetch(
          `/api/almoxarifado/admin/movimentos?page=${page}&limit=${LIMIT}`,
          { credentials: "include" }
        ),
      ]);

      const resumoJson = await resResumo.json();
      const movJson = await resMov.json();

      if (!resumoJson?.sucesso) {
        throw new Error("Erro ao carregar resumo");
      }

      if (!movJson?.sucesso) {
        throw new Error("Erro ao carregar movimentações");
      }

      setResumo(resumoJson.resumo);
      setMovimentos(movJson.data ?? []);
      setTotalPages(movJson.pagination?.totalPages ?? 1);
    } catch {
      showToast("Erro ao carregar dados do almoxarifado", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [page]);

  /* ============================
   * COLUNAS MOVIMENTAÇÕES
   * ============================ */
  const columns: TableColumn<MovimentoDTO>[] = useMemo(
    () => [
      {
        header: "Data",
        render: (m) =>
          new Date(m.dataMovimento).toLocaleString("pt-BR"),
      },
      {
        header: "Item",
        render: (m) => m.item?.nome ?? "-",
      },
      {
        header: "Local",
        render: (m) => m.local?.nome ?? "-",
      },
      {
        header: "Tipo",
        render: (m) => (
          <span
            className={`br-badge br-badge--${m.tipo.toLowerCase()}`}
          >
            {m.tipo}
          </span>
        ),
      },
      {
        header: "Qtd",
        render: (m) => m.quantidade,
      },
      {
        header: "Saldo após",
        render: (m) => m.saldoApos,
      },
    ],
    []
  );

  if (loading) {
    return <p>Carregando almoxarifado...</p>;
  }

  return (
    <div className="space-y-8">
      <h1 className="title">Almoxarifado</h1>

      {/* ============================
       * NAVEGAÇÃO
       * ============================ */}
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => router.push("/dashboard/almoxarifado/categorias")}>
          Categorias
        </Button>
        <Button onClick={() => router.push("/dashboard/almoxarifado/itens")}>
          Itens
        </Button>
        <Button onClick={() => router.push("/dashboard/almoxarifado/locais")}>
          Locais
        </Button>
        <Button onClick={() => router.push("/dashboard/almoxarifado/estoque")}>
          Estoque
        </Button>
        <Button onClick={() => router.push("/dashboard/almoxarifado/movimentos")}>
          Movimentações
        </Button>
        <Button onClick={() => router.push("/dashboard/almoxarifado/requisicoes")}>
          Requisições
        </Button>
      </div>

      {/* ============================
       * CARDS RESUMO
       * ============================ */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card">
          <strong>Itens</strong>
          <div>{resumo?.itens?.total ?? 0}</div>
        </div>

        <div className="card">
          <strong>Estoque crítico</strong>
          <div>{resumo?.itens?.estoqueCritico ?? 0}</div>
        </div>

        <div className="card">
          <strong>Requisições pendentes</strong>
          <div>{resumo?.requisicoes?.pendentes ?? 0}</div>
        </div>
      </div>

      {/* ============================
       * MOVIMENTAÇÕES RECENTES
       * ============================ */}
      <div className="space-y-4">
        <h2 className="subtitle">Últimas movimentações</h2>

        <Table
          columns={columns}
          data={movimentos}
          rowKey={(m) => m.id}
          emptyMessage="Nenhuma movimentação encontrada"
        />

        <Pagination
          pagina={page}
          totalPaginas={totalPages}
          limite={LIMIT}
          onPageChange={setPage}
          onLimitChange={() => {}}
        />
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { Table, TableColumn } from "@/src/components/ui/Table/Table";
import { formatCurrencyBR } from "@/src/core/utils/utils";
import { LicitacaoPublic } from "@/src/types/licitacao";

function money(value: unknown): string {
  const n = Number(value ?? 0);
  return formatCurrencyBR(Number.isNaN(n) ? 0 : n);
}

export function LicitacoesTable({
  data,
  loading,
}: {
  data: LicitacaoPublic[];
  loading?: boolean;
}) {
  const columns: TableColumn<LicitacaoPublic>[] = [
    {
      header: "Processo",
      render: (row) => `${row.numeroProcesso}/${row.ano}`,
    },
    {
      header: "Objeto",
      render: (row) => row.objeto,
    },
    {
      header: "Órgão",
      render: (row) => row.orgaoNome,
    },
    {
      header: "Modalidade",
      render: (row) => row.modalidade,
    },
    {
      header: "Valor estimado",
      render: (row) => money(row.valorEstimado),
      className: "text-right",
    },
    {
      header: "Ações",
      render: (row) => (
        <Link
          href={`/licitacoes_contratos/${row.id}`}
          className="br-link"
        >
          Detalhar
        </Link>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={data}
      loading={loading}
      emptyMessage="Nenhuma licitação encontrada."
      rowKey={(row) => row.id}
    />
  );
}

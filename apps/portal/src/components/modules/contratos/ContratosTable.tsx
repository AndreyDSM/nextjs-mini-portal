"use client";

import Link from "next/link";
import { Table, TableColumn } from "@/src/components/ui/Table/Table";
import { formatCurrencyBR } from "@/src/core/utils/utils";

type Contrato = {
  id: string;
  numeroContrato: string;
  fornecedorNome: string;
  valor: number;
  inicioVigencia: string;
  fimVigencia?: string | null;
};

function money(value: unknown): string {
  const n = Number(value ?? 0);
  return formatCurrencyBR(Number.isNaN(n) ? 0 : n);
}


export function ContratosTable({
  data,
  loading,
}: {
  data: Contrato[];
  loading?: boolean;
}) {
  const columns: TableColumn<Contrato>[] = [
    {
      header: "Contrato",
      render: (row) => row.numeroContrato,
    },
    {
      header: "Fornecedor",
      render: (row) => row.fornecedorNome,
    },
    {
      header: "Valor",
      render: (row) => money(row.valor),
      className: "text-right",
    },
    {
      header: "Vigência",
      render: (row) =>
        `${new Date(row.inicioVigencia).toLocaleDateString("pt-BR")} → ${
          row.fimVigencia
            ? new Date(row.fimVigencia).toLocaleDateString("pt-BR")
            : "Indeterminado"
        }`,
    },
    {
        header: "Ações",
        render: (row) => (
          <Link
            href={`/licitacoes_contratos/contratos/${row.id}`}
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
      emptyMessage="Nenhum contrato encontrado."
      rowKey={(row) => row.id}
    />
  );
}

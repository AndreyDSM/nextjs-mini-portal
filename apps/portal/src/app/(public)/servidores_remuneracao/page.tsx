"use client";

import { useEffect, useState } from "react";
import { Button } from "@/src/components/ui/Button/Button";
import { Table } from "@/src/components/ui/Table/Table";
import { Pagination } from "@/src/components/ui/Pagination/Pagination";
import { formatCurrencyBR } from "@/src/core/utils/utils";
import { getPublicRemuneracoes } from "@/src/services/servidoresRemuneracaoPublic";
import { Input } from "@/src/components/ui/Input/input";


export default function RemuneracoesPublicPage() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]);

  // filtros
  const [orgao, setOrgao] = useState("");
  const [cargo, setCargo] = useState("");
  const [mes, setMes] = useState("");
  const [ano, setAno] = useState("");

  // paginação
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  async function buscar(p = 1) {
    setLoading(true);

    const res = await getPublicRemuneracoes({
      page: p,
      limit,
      mes,
      ano,
      cargo,
      orgao,
    });

    setLoading(false);

    if (res.sucesso) {
      setData(res.remuneracoes);
      setTotalPages(res.pagination.totalPaginas);
      setPage(p);
    } else {
      setData([]);
      setTotalPages(1);
    }
  }

  useEffect(() => {
    buscar(1);
  }, []);

  const columns = [
    {
      header: "Servidor",
      render: (row: any) => row.nomeServidor,
    },
    {
      header: "Matrícula",
      render: (row: any) => row.matricula,
    },
    {
      header: "Cargo",
      render: (row: any) => row.cargo,
    },
    {
      header: "Órgão",
      render: (row: any) => row.orgao,
    },
    {
      header: "Competência",
      render: (row: any) =>
        `${String(row.mes).padStart(2, "0")}/${row.ano}`,
    },
    {
      header: "Bruta",
      render: (row: any) =>
        formatCurrencyBR(Number(row.remuneracaoBruta)),
    },
    {
      header: "Descontos",
      render: (row: any) =>
        formatCurrencyBR(Number(row.descontos)),
    },
    {
      header: "Líquida",
      render: (row: any) =>
        formatCurrencyBR(Number(row.remuneracaoLiquida)),
    },
  ];

  return (
    <section className="p-6">
      {/* =====================
          TÍTULO
      ===================== */}
      <h1 className="text-2xl font-semibold">Remuneração</h1>
      <p className="text-slate-500 mb-6">
        Consulte a remuneração dos servidores públicos.
      </p>

      {/* =====================
          FILTROS
      ===================== */}
        <div className="grid grid-cols-4 gap-4">

          <Input
            label="Órgão"
            value={orgao}
            onChange={(e) => setOrgao(e.currentTarget.value)}
            placeholder="Ex: Secretaria de Educação"
          />

          <Input
            label="Cargo"
            value={cargo}
            onChange={(e) => setCargo(e.currentTarget.value)}
            placeholder="Ex: Professor"
          />

          <Input
            label="Mês"
            inputMode="numeric"
            maxLength={2}
            value={mes}
            onChange={(e) =>
              setMes(e.currentTarget.value.replace(/\D/g, ""))
            }
            placeholder="MM"
          />

          <Input
            label="Ano"
            inputMode="numeric"
            maxLength={4}
            value={ano}
            onChange={(e) =>
              setAno(e.currentTarget.value.replace(/\D/g, ""))
            }
            placeholder="AAAA"
          />

        </div>

        <div className="flex justify-end mt-4">
          <Button className="btn-primary" onClick={() => buscar(1)}>
            Buscar Avançado
          </Button>
        </div>


      {/* =====================
          TABELA
      ===================== */}
      <Table
        columns={columns}
        data={data}
        loading={loading}
        emptyMessage="Nenhum registro encontrado."
      />

      {/* =====================
          PAGINAÇÃO
      ===================== */}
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
    </section>
  );
}
